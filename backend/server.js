const express = require('express');
const app = express();
const cors = require('cors');
const connectDB = require('../backend/dbses/mongo');
const Students = require('../backend/model/studentmodel');
const Subject = require('../backend/model/subjectmodel');
const Attained = require('../backend/model/attainedmodel');


app.use(express.json());
app.listen(9000, () => {console.log('listening on port 9000')})

app.use(cors({
  origin: 'http://localhost:5173', 
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));


app.post('/api', async(req,res)=> {
    const newstudent = new Students(req.body)
    const savedStudent = await newstudent.save()
    res.status(201).json(savedStudent)   
})
app.post('/api/authenticate', async (req, res) => {
    const { _id, password } = req.body;
    
    try {
        const student = await Students.findOne({ _id, password });
        if (!student) return res.status(401).json({ msg: 'Invalid credentials' });
        res.json(student);
    } catch (error) {
        res.status(500).json({ msg: 'Server error' });
    }
});

app.post('/api/subjectlist', async (req, res) => {
    const newSubject = new Subject(req.body)
    const savedSubject = await newSubject.save()
    res.status(201).json(savedSubject)   
})
app.get('/api/subjectlist', async (req, res) => {
  try {
    const subjectList = await Subject.find({});
    res.json(subjectList);
  } catch (error) {
    res.status(500).json({ msg: 'Server error' });
  }
});



app.get('/api/:collegeId', async (req, res) => {
    const { collegeId } = req.params;
    
    try {
      const student = await Students.findOne({ _id: collegeId }); 
      if (!student) {
        return res.status(404).json({ msg: 'Student not found' });
      }
      res.json(student);
    } catch (error) {
      res.status(500).json({ msg: 'Server error' });
    }
  });
  app.get('/api/subjectlist/:collegeId', async (req, res) => {
    const { collegeId } = req.params;

    try {
    
        const student = await Students.findById(collegeId);
        if (!student) {
            return res.status(404).json({ msg: 'Student not found' });
        }

        const classLevel = student.personal_dat.class;
        const subjects = await Subject.find({ classLevel });
        res.json(subjects);
    } catch (error) {
        res.status(500).json({ msg: 'Server error' });
    }
});
// HIS IS THE UNIMPLEMENTED TEACHER PORTAL LOGIC API   //
app.post('/api/attained/:collegeid/:subjectCode', async (req, res) => {
  const { collegeid, subjectCode } = req.params;
  const { attainedmarks, fullmarks, highestmarks } = req.body;

  try {
    const newAttained = new Attained({
      attainedmarks,
      fullmarks,
      highestmarks,
      subjectCode,
      collegeid
    });

    const savedAttained = await newAttained.save();
    res.status(201).json(savedAttained);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/attained/:collegeid/:subjectCode', async (req, res) => {
  const { collegeid, subjectCode } = req.params;

  try {
    const attainedData = await Attained.findOne({ collegeid, subjectCode });

    if (!attainedData) {
      return res.status(404).json({ msg: 'Data not found' });
    }

    res.status(200).json(attainedData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
    

connectDB(); 