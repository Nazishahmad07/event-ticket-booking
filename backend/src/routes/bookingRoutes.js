const router=require('express').Router(); const c=require('../controllers/bookingController'); const {protect}=require('../middleware/auth');
router.use(protect); router.get('/me',c.mine); router.post('/:id/cancel',c.cancel); module.exports=router;
