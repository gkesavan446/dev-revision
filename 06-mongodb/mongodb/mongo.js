// mongoDB Guide

// mongosh 

// show dbs - to see the list of dbs

//db - to know the current db

// use dbname - to switch the db or it will create the new db

// show collections - to list the collections of db

//you can create collection 2 methods either by 

// method1: db.createCollection("Movies")
// method2: directly by inserting documents into collection, db.movies.insertOne({name: "Coolie"})

// to insert data:

db.movies.insertMany([
    {
        "id": "99",
        "name": "Vikram",
        "poster": "https://m.media-amazon.com/images/M/MV5BMmJhYTYxMGEtNjQ5NS00MWZiLWEwN2ItYjJmMWE2YTU1YWYxXkEyXkFqcGdeQXVyMTEzNzg0Mjkx._V1_.jpg",
        "rating": 8.4,
        "summary": "Members of a black ops team must track and eliminate a gang of masked murderers.",
        "trailer": "https://www.youtube.com/embed/OKBMCL-frPU"
    },
    {
        "id": "100",
        "name": "RRR",
        "poster": "https://englishtribuneimages.blob.core.windows.net/gallary-content/2021/6/Desk/2021_6$largeimg_977224513.JPG",
        "rating": 8.8,
        "summary": "RRR is an upcoming Indian Telugu-language period action drama film directed by S. S. Rajamouli, and produced by D. V. V. Danayya of DVV Entertainments.",
        "trailer": "https://www.youtube.com/embed/f_vbAtFSEc0"
    },
    {
        "id": "101",
        "name": "Iron man 2",
        "poster": "https://m.media-amazon.com/images/M/MV5BMTM0MDgwNjMyMl5BMl5BanBnXkFtZTcwNTg3NzAzMw@@._V1_FMjpg_UX1000_.jpg",
        "rating": 7,
        "summary": "With the world now aware that he is Iron Man, billionaire inventor Tony Stark (Robert Downey Jr.) faces pressure from all sides to share his technology with the military. He is reluctant to divulge the secrets of his armored suit, fearing the information will fall into the wrong hands. With Pepper Potts (Gwyneth Paltrow) and Rhodes (Don Cheadle) by his side, Tony must forge new alliances and confront a powerful new enemy.",
        "trailer": "https://www.youtube.com/embed/wKtcmiifycU"
    },
    {
        "id": "102",
        "name": "No Country for Old Men",
        "poster": "https://upload.wikimedia.org/wikipedia/en/8/8b/No_Country_for_Old_Men_poster.jpg",
        "rating": 8.1,
        "summary": "A hunter's life takes a drastic turn when he discovers two million dollars while strolling through the aftermath of a drug deal. He is then pursued by a psychopathic killer who wants the money.",
        "trailer": "https://www.youtube.com/embed/38A__WT3-o0"
    },
    {
        "id": "103",
        "name": "Jai Bhim",
        "poster": "https://m.media-amazon.com/images/M/MV5BY2Y5ZWMwZDgtZDQxYy00Mjk0LThhY2YtMmU1MTRmMjVhMjRiXkEyXkFqcGdeQXVyMTI1NDEyNTM5._V1_FMjpg_UX1000_.jpg",
        "summary": "A tribal woman and a righteous lawyer battle in court to unravel the mystery around the disappearance of her husband, who was picked up the police on a false case",
        "rating": 8.8,
        "trailer": "https://www.youtube.com/embed/nnXpbTFrqXA"
    },
    {
        "id": "104",
        "name": "The Avengers",
        "rating": 8,
        "summary": "Marvel's The Avengers (classified under the name Marvel Avengers\n Assemble in the United Kingdom and Ireland), or simply The Avengers, is\n a 2012 American superhero film based on the Marvel Comics superhero team\n of the same name.",
        "poster": "https://terrigen-cdn-dev.marvel.com/content/prod/1x/avengersendgame_lob_crd_05.jpg",
        "trailer": "https://www.youtube.com/embed/eOrNdBpGMv8"
    },
    {
        "id": "105",
        "name": "Interstellar",
        "poster": "https://m.media-amazon.com/images/I/A1JVqNMI7UL._SL1500_.jpg",
        "rating": 8.6,
        "summary": "When Earth becomes uninhabitable in the future, a farmer and ex-NASA\n pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team\n of researchers, to find a new planet for humans.",
        "trailer": "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
        "id": "106",
        "name": "Baahubali",
        "poster": "https://flxt.tmsimg.com/assets/p11546593_p_v10_af.jpg",
        "rating": 8,
        "summary": "In the kingdom of Mahishmati, Shivudu falls in love with a young warrior woman. While trying to woo her, he learns about the conflict-ridden past of his family and his true legacy.",
        "trailer": "https://www.youtube.com/embed/sOEg_YZQsTI"
    },
    {
        "id": "107",
        "name": "Ratatouille",
        "poster": "https://resizing.flixster.com/gL_JpWcD7sNHNYSwI1ff069Yyug=/ems.ZW1zLXByZC1hc3NldHMvbW92aWVzLzc4ZmJhZjZiLTEzNWMtNDIwOC1hYzU1LTgwZjE3ZjQzNTdiNy5qcGc=",
        "rating": 8,
        "summary": "Remy, a rat, aspires to become a renowned French chef. However, he fails to realise that people despise rodents and will never enjoy a meal cooked by him.",
        "trailer": "https://www.youtube.com/embed/NgsQ8mVkN8w"
    },
    {
        "name": "PS2",
        "poster": "https://m.media-amazon.com/images/M/MV5BYjFjMTQzY2EtZjQ5MC00NGUyLWJiYWMtZDI3MTQ1MGU4OGY2XkEyXkFqcGdeQXVyNDExMjcyMzA@._V1_.jpg",
        "summary": "Ponniyin Selvan: I is an upcoming Indian Tamil-language epic period action film directed by Mani Ratnam, who co-wrote it with Elango Kumaravel and B. Jeyamohan",
        "rating": 8,
        "trailer": "https://www.youtube.com/embed/KsH2LA8pCjo",
        "id": "108"
    },
    {
        "name": "Thor: Ragnarok",
        "poster": "https://m.media-amazon.com/images/M/MV5BMjMyNDkzMzI1OF5BMl5BanBnXkFtZTgwODcxODg5MjI@._V1_.jpg",
        "summary": "When Earth becomes uninhabitable in the future, a farmer and ex-NASA\\n pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team\\n of researchers, to find a new planet for humans.",
        "rating": 8.8,
        "trailer": "https://youtu.be/NgsQ8mVkN8w",
        "id": "109"
    }
])

// to find the entire data of that collection:

db.movies.find({})

//to find the particular data that matching the query
db.movies.findOne({ name: "Vikram" });

// greater than: 
db.movies.find({ rating: { $gt: 8 } })
// greater than or equal to: 
db.movies.find({ rating: { "$gte": 8.8 } }) // enclosing in quotation marks also correct
db.movies.find({ rating: { $gte: 8.8 } })

// lesser than:
db.movies.find({ rating: { $lt: 8.8 } })
db.movies.find({ rating: { $lte: 8.8 } })

// To search specific document: in operator

db.movies.find({ rating: { $in: [7, 8.4] } })

// to search except that perticular document: not in operator

db.movies.find({ rating: { $nin: [7, 8.4] } })

//   Not equal to:

db.movies.find({ rating: { $ne: 8.8 } })


// projections:
// Inclusion:
db.movies.find({}, { name: 1, rating: 1 })

//Exclusion:
db.movies.find({}, { name: 0, rating: 0 })

//we can mix both inclusion and exclusion only in:

db.movies.find({}, { _id: 0, name: 1, rating: 1 })

//Count

db.movies.find({}).count()

//sort
//sorting can be done in 2 ways one is directly by giving sort() or by aggregate
//asc
// method 1
db.movies.find({}, { name: 1, rating: 1 }).sort({ rating: 1 })
//method 2
db.movies.aggregate([{ $sort: { rating: 1 } }])
//desc
db.newmongo.find({}, { name: 1, rating: 1 }).sort({ rating: -1 })

//Nested Sort

db.movies.find({}, { name: 1, rating: 1 }).sort({ rating: 1, name: 1 })
db.movies.find({}, { name: 1, rating: 1 }).sort({ rating: -1, name: -1 })

//limit

db.movies.find({}, { _id: 0, name: 1, rating: 1 }).sort({ rating: 1, name: 1 }).limit(2)

// for offset we use  skip 

db.newmongo.find({}, { _id: 0, name: 1, rating: 1 }).sort({ rating: 1, name: 1 }).limit(2).skip(2)

//aggregate:

db.orders.insertMany([
    {
        _id: 0,
        productName: "Steel beam",
        status: "new",
        quantity: 10
    },
    {
        _id: 1,
        productName: "Steel beam",
        status: "urgent",
        quantity: 20
    },
    {
        _id: 2,
        productName: "Steel beam",
        status: "urgent",
        quantity: 30
    },
    {
        _id: 3,
        productName: "Iron rod",
        status: "new",
        quantity: 15
    },
    {
        _id: 4,
        productName: "Iron rod",
        status: "urgent",
        quantity: 50
    },
    {
        _id: 5,
        productName: "Iron rod",
        status: "urgent",
        quantity: 10
    }
])


db.orders.aggregate([
    { "$match": { status: "urgent" } },
    {
        "$group": {
            "_id": "$productName",
            "Total": { "$sum": "$quantity" }
        }
    }
])


db.ordercheck.aggregate([
    { $match: { status: "urgent" } },
    {
        $group: {
            "_id": "$productName",
            "Total": { $sum: "$quantity" }
        }
    }
])

// Update //always try with find statement first

db.newmongo.updateMany({}, { $set: { language: "English" } })

// Update only one

db.newmongo.updateOne({ name: "Vikram" }, { $set: { language: "Tamil" } })

// Delete
db.newmongo.deleteMany({})

db.newmongo.deleteOne({ name: "Vikram" })

//company db

// Task

// Return only active users who have logged in within the last 7 days, sorted by most recent login first.

//User Collections

db.User.insertMany([
    {
        name: "Kesavan",
        isActive: true,
        lastLogin: new Date()
    },
    {
        name: "Ajay",
        isActive: true,
        lastLogin: new Date()
    },
    {
        name: "Aravind",
        isActive: false,
        lastLogin: new Date()
    },
])

db.User.find({ "isActive": true })

db.user.find({ "lastLogin": { $gte: new Date(new Date().setDate(new Date().getDate() - 7)) } })

db.User.aggregate([{ "$match": { isActive: true } }])

db.User.aggregate([{ "$sort": { lastLogin: -1 } }])

db.User.aggregate([
    {
        "$match": { isActive: true }
    },
    {
        "$sort": { lastLogin: -1 }
    }
])

// products collection in company DB

// Task

// Write a MongoDB shell query to:
// Return products where stock > 0
// Group them by category
// Calculate:
// totalProducts per category
// averagePrice per category
// Sort categories by averagePrice (highest first)

db.products.aggregate([
    {
        $group: {
            "_id": "$category",
            "productsCount": { $sum: 1 },
            "Average": { $avg: "$price" }
        }
    },
    {
        $sort: { Average: 1 }
    }
])


db.products.insertMany([
    {
        name: "Apple",
        price: 240,
        category: "fruits",
        stock: 10
    },
    {
        name: "Oragne",
        price: 180,
        category: "fruits",
        stock: 16
    },
    {
        name: "Banana",
        price: 40,
        category: "fruits",
        stock: 11
    },
    {
        name: "Carrot",
        price: 240,
        category: "Vegetables",
        stock: 4
    }
])

db.products.find()

db.products.aggregate([
    {
        "$match": { stock: { $gt: 0 } }
    },
    {
        "$group": {
            "_id": "$category",
            "totalProducts": { "$sum": 1 },
            "averagePrice": { "$avg": "$price" }
        }
    },
    {
        "$sort": { averagePrice: -1 }
    }
])



