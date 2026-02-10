import express from 'express';


const router = express.Router();

router.get('/sign-up', (req, res) => {
    res.json({ data: 'You hit the sign-up endpoint'});
});


export default router;