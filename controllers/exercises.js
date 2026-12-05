import Exercise from '../models/Exercise.ts';

async function index(req, res) {
    try{
        const exercises = await Exercise.getAll();
        res.status(200).send(exercises);
    } catch(err){
        res.status(500).send({error: err.message})
    }
}

async function getById(req, res) {
    try{
        const id = Number(req.params.id)
        const exercise = await Exercise.getById(id);
        res.status(200).send(exercise);
    } catch(err){
        res.status(500).send({error: err.message})
    }
}

export default { index, getById };