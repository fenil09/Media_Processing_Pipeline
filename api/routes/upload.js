const {S3Client,PutObjectCommand} = require('@aws-sdk/client-s3');
const dotenv = require('dotenv')
dotenv.config()
async function handleupload(file,req,res){
    const s3= new S3Client({
        region: process.env.AWS_Region,
        credentials:{
            accessKeyId: process.env.AWS_Access_KEY_ID,
            secretAccessKey: process.env.AWS_ACCESS_KEY
        }
    })
   
   const key= `uploads/${Date.now()}-${file.originalname}`;
   const params = {
    Bucket: process.env.AWS_S3_Bucket,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype,
   }
   await s3.send(new PutObjectCommand(params))
    return{
        message: "Upload done"
    }
}


module.exports=handleupload 