const bookModel = require("../Models/bookModel");
const stripe = require('stripe')(process.env.stripeSecret);
exports.addBook = async (req, res) => {
  try {
    let sellerMail = req.userMail;
    let {
      title,
      author,
      noOfPages,
      price,
      imgURL,
      discountPrice,
      abstract,
      language,
      publisher,
      ISBN,
      category,
    } = req.body;

    let images = req.files.map((eachFile) => eachFile.filename);
    if (
      sellerMail &&
      title &&
      author &&
      noOfPages &&
      imgURL &&
      price &&
      discountPrice &&
      abstract &&
      language &&
      ISBN &&
      category &&
      publisher &&
      images
    ) {
      let newBook = new bookModel({
        sellerMail,
        title,
        author,
        noOfPages,
        price,
        discountPrice,
        abstract,
        language,
        ISBN,
        category,
        publisher,
        imgURL,
        uploadedImages: images,
      });
      await newBook.save();
      res.status(201).json(newBook);
    } else {
      res.status(400).json({ message: "pls fill the fields" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};
exports.getAllBooks = async(req,res)=>{
  try {
    let searchkey = req.query.searchkey

    let pattern = {
      title:{
        $regex : searchkey,
        $options : "i"
      }
    }

    let allBooks = await bookModel.find(pattern)
    res.status(200).json(allBooks)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Something went wrong in the server" })
  }
}



exports.getLimitedBooks = async(req,res)=>{
  try {
    let limitedBooks = await bookModel.find().limit(4)
    res.status(200).json(limitedBooks)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Something went wrong in the server" })
  }
}

exports.getSingleBook = async(req,res)=>{
  try {
    let {id} = req.params
    let bookData = await bookModel.findById({_id:id})
    res.status(200).json(bookData)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Something went wrong in the server" })
  }
}

exports.buyBook=async(req,res)=>{
  try {
    let buyerMail = req.userMail
    let id = req.params.id
    // findByIdAndUpdate is used to find and update
    let bookDetails = await bookModel.findByIdAndUpdate({_id:id},{buyerMail},{new:true})

    let actualPrice = bookDetails.price - bookDetails.discountPrice
    let line_items = [
      {
        price_data :{
          currency:'usd',
          product_data:{
            name:bookDetails.title,
            description:bookDetails.abstract,
            images:[bookDetails.imgURL],
            metadata:{
              title:bookDetails.title,
              sellerMail:bookDetails.sellerMail,
              bookId:id,
              price:bookDetails.price,
              discountPrice:bookDetails.discountPrice,
              buyerMail:buyerMail
            }
          },
          unit_amount: Math.round(actualPrice*100)

        },
        quantity:1,
      }
    ]
    let session = await stripe.checkout.sessions.create({
      payment_method_types:["card"],
      line_items,
      mode:'payment',
      success_url:`http://localhost:5173/payment-success`,
      cancel_url:`http://localhost:5173/payment-failure`
    })

    res.status(200).json(session)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Something went wrong in the server" })
  }
}

exports.bookStatus=async(req,res)=>{
  try {
    let userMail = req.userMail
    let bookData = await bookModel.find({sellerMail:userMail})
     res.status(200).json(bookData)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Something went wrong in the server" })
  }
}

exports.bookPurchase=async(req,res)=>{
  try {
    let userMail = req.userMail
    let bookBuyer = await bookModel.find({buyerMail:userMail})
     res.status(200).json(bookBuyer)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Something went wrong in the server" })
  }
}