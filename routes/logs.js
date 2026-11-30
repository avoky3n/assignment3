let express = require('express');
let router = express.Router();
let mongoose = require('mongoose')

let Log = require('../models/log')


router.get('/',async(req,res,next) => {
    try{
        const loglist = await Log.find();
        res.render('logs/list', {
            title:'Car Logs',
            loglist:loglist

        })
        
    }
    catch(err){
        console.log(err)
        res.render('logs/list', {
            title: 'Car Logbook',
            loglist: [],
            error:'Error on Server'
        })

    }
})

/* create/add operation */
/* Get operation */
router.get('/add', async(req,res,next) => {
    try{
        res.render('logs/add', {
            title: 'Add Log Entry'
        })

    }
    catch(err){
        console.log(err)
        res.render('logs/list', {
            title: 'Car Logbook',
            loglist: [],
            error:'Error on Server'
        })  
    }
});

/* Post Operation */
router.post('/add', async(req,res,next) => {
     try{
      let newLog = Log({
        vehicle: req.body.vehicle,
        entry: req.body.entry,
        date: req.body.date,
        odometer: req.body.odometer,
        cost: req.body.cost,
        notes: req.body.notes
      })

      await Log.create(newLog);
        res.redirect('/logs');
      

    }
    catch(err){
        console.log(err)
        res.render('logs/list', {
            title: 'Car Logbook',
            loglist: [],
            error:'Error on Server'
        })
    }

});

/* Update Operation */
router.get('/edit/:id', async(req,res,next) => {
    try{
        const id = req.params.id;
        const logToEdit = await Log.findById(id);
        res.render('logs/edit', {
            title: 'Edit Log',
            Log: logToEdit
        })   
    }
    catch(err){
        console.error(err);
        next(err);

    }
});

/* Post Operation */
router.post('/edit/:id', async(req,res,next) => {
    try{
        let id = req.params.id;
        let updatedLog = {

            vehicle: req.body.vehicle,
            entry: req.body.entry,
            date: req.body.date,
            odometer: req.body.odometer,
            cost: req.body.cost,
            notes: req.body.notes

        }  

        await Log.findByIdAndUpdate(id, updatedLog);
        res.redirect('/logs')

    }
    catch(err){
        res.render('logs/list', {
            title: 'Car Logbook',
            loglist: [],
            error:'Error on Server'
        })

    }
});

router.get('/delete/:id', async(req,res,next) => {
    try{
        let id = req.params.id;
        await Log.deleteOne({_id:id});
        res.redirect('/logs');
    
    }
    catch(err){
        res.render('logs/list', {
            title: 'Car Logbook',
            loglist: [],
            error:'Error on Server'
        })

    }

});

module.exports = router;