import multer from 'multer';
import path from 'path'
// const storage = multer.memoryStorage();   // for ram storage : one time store

// for diskStorage : 
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);  // Unique file name
    }
})

// only images files will be accepted
const fileFilter = (req, file, cb) => {

    console.log("--> File received by Multer:", file);

    const alloweExtensions = ['.png', '.jpg', '.jpeg', '.webp'];
    const ext = path.extname(file.originalname).toLowerCase();


    if (file.mimetype.startsWith('image/') || alloweExtensions.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('Only image file are allowed'), false);
    }

};


export const upload = multer(
    {
        storage,
        fileFilter,
        limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
    }
)