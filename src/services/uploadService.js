const {PutObjectCommand} = require ("@aws-sdk/client-s3");
const r2 = require('../config/r2');

async function uploadImagem(fileBuffer, fileName) {
    
    const command = new PutObjectCommand ({
        Bucket: process.env.R2_BUCKET,
        Key: fileName,
        Body: fileBuffer,
        ContentType: "image/png",
    });

    await r2.send(command);

    return `${process.env.R2_PUBLIC_URL}/${fileName}`;

}

module.exports = uploadImagem;
