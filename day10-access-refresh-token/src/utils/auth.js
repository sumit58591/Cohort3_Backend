import jwt from "jsonwebtoken";
import config from "../config/config.js";

export const generateTokens = ({userId}) => {
    const access_token = jwt.sign({id: userId}, config.ACCESS_TOKEN_SECRET, {expiresIn: "15m"});
    const refresh_token = jwt.sign({id: userId}, config.REFRESH_TOKEN_SECRET, {expiresIn: "7d"});

    return { access_token, refresh_token };
};

export function verifyAccessToken(token) {
    const decoded = jwt.verify(token, config.ACCESS_TOKEN_SECRET);
    return decoded;
}

export function verifyRefreshToken(token) {
    const decoded = jwt.verify(token, config.REFRESH_TOKEN_SECRET);
    return decoded;
}