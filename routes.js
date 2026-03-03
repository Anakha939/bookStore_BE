const express = require('express')
const { registerUser, loginUser, googleLogin, getUserDetails, updateProfile, getAllUsers } = require('./Controllers/AuthControllers')
const JWTMiddleware = require('./Middlewares/JWTMiddleware')
const multerConfig = require('./Middlewares/multerMiddleware')
const { addBook, getAllBooks, getLimitedBooks, getSingleBook, buyBook, bookStatus, bookPurchase } = require('./Controllers/BookControllers')
const jwtAdminMiddleware = require('./Middlewares/JWTAdminMiddleware')

const router = express.Router()
// user
router.post('/registerUser',registerUser)

router.post('/loginUser',loginUser)

router.post('/googleLogin',googleLogin)

router.get('/getUserDetails',JWTMiddleware,getUserDetails)

router.put('/:id/updateUser',JWTMiddleware,multerConfig.single('proPic'),updateProfile)

router.get('/getAllUsers',jwtAdminMiddleware,getAllUsers)

// router.get('/dummyApi',JWTMiddleware)

// book

router.post('/addBook',JWTMiddleware,multerConfig.array('uploadedImages'),addBook)

router.get('/getAllBooks',JWTMiddleware,getAllBooks)

router.get('/getLimitedBooks',getLimitedBooks)

router.get('/:id/getSingleBook',JWTMiddleware,getSingleBook)

router.patch('/:id/makepayment',JWTMiddleware,buyBook)

router.get('/getBookStatus',JWTMiddleware,bookStatus)

router.get('/getBookPurchase',JWTMiddleware,bookPurchase)

module.exports = router