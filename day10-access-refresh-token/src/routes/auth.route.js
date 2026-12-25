import { Router } from "express";
import userModel from "../models/user.model.js";
import { generateTokens, verifyAccessToken, verifyRefreshToken } from "../utils/auth.js";
import bcrypt from "bcryptjs";

const router = Router();

/*
    @POST - api/auth/register
*/

router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    const isUserExists = await userModel.findOne({email});
    if(isUserExists) {
        return res.status(400).json({
            message: "User already exists",
            errors: [
                {
                    field: "email",
                    message: "User already exists"
                }
            ]
        });
    }

    const user = await userModel.create({
        email, name, passwordHash: await bcrypt.hash(password, 12)  
    });

    const { access_token, refresh_token } = generateTokens({userId: user._id});
    
    user.refreshToken = refresh_token;
    await user.save();

    res.cookie("refreshToken", refresh_token, {
        httpOnly: true
    });

    return res.status(201).json({
        message: "User registered successfully!",
        data: {
            user: {
                name: user.name,
                email: user.email
            }
        },
        access_token
    });
});

/*
    @GET - api/auth/me
*/
router.get('/me', async(req, res) => {
    const token = req.headers.authorization?.split(" ")[1];
    try {
        const decoded = verifyAccessToken(token);
        const user = await userModel.findById(decoded.id);
        return res.status(200).json({
            message: "User fetched successfully",
            data: {
                user: {
                    name: user.name,
                    email: user.email
                }
            }
        });
    } catch(err) {
        return res.status(401).json({
            message: "Unauthorized, Invalid or expired access token"
        });
    }
});

/*
    @POST - api/auth/refresh
*/
router.post('/refresh', async(req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken) {
        return res.status(401).json({
            message: "Unauthorized, refresh token not found"
        });
    }

    try {
        const decoded = await verifyRefreshToken(refreshToken);
        const user = await userModel.findById(decoded.id);
        if(refreshToken !== user.refreshToken) {
            user.refreshToken = null;
            await user.save();

            return res.status(401).json({
                message: "Unauthorized, refresh token mismatched"
            })
        }

        const { access_token, refresh_token } = generateTokens({userId: user.id});
        res.cookie("refreshToken", refresh_token, {httpOnly: true});

        user.refreshToken = refresh_token;
        await user.save();

        return res.status(200).json({
            message: "Tokens refreshed successfully",
            access_token
        })

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized, Invalid or expired token"
        });
    }   
});

export default router;