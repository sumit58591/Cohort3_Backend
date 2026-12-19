const { ImageKit, toFile } = require('@imagekit/nodejs');

const storageInstance = new ImageKit({
    urlEndpoint: process.env.IMAGEKIT_URL,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

// const sendFiles = async (file, fileName) => {
//     const obj = {
//         file,
//         fileName,
//         folder: "Cohort-3_Image-kit"
//     }

//     return await storageInstance.files.upload(obj);
// }

// const sendFiles = async (file, fileName) => {
//     try {
//         console.log("File received:", Buffer.isBuffer(file));
//         console.log("Filename:", fileName);

//         const obj = {
//             file,
//             fileName,
//             folder: "Cohort-3_Image-kit"
//         };

//         const response = await storageInstance.files.upload(obj);

//         console.log("Upload successful:", response.url);

//         return response;

//     } catch (error) {
//         console.log("ImageKit upload error:", error);
//         throw error;
//     }
// };

const sendFiles = async (file, fileName) => {

    const fileObject = await toFile(file, fileName);

    const response = await storageInstance.files.upload({
        file: fileObject,
        fileName: fileName,
        folder: "Cohort-3_Image-kit"
    });

    return response;
};

module.exports = sendFiles;