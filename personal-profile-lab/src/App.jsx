import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
  
const sampleProfile = {
    name: "วรินทร เครืออินตา",
    studentId: "67543210065-8",
    major: "วิศวกรรมซอฟต์แวร์",
    year: 2,
    age: 21,
    gpa: 3.75,
    email: "warintorn_kh67@live.rmutl.ac.th",
    hobbies: [
        "เขียนโค้ด",
        "เล่นเกม",
        "ดูหนัง",
        "ฟังเพลง",
        "อ่านหนังสือ"
    ],
    skills: [
        "JavaScript",
        "React.js",
        "HTML/CSS",
        "Python",
        "Git",
        "Node.js"
    ],
    // Fields สำหรับ Challenge
    challengeScore: 0,
    challengeLevel: 1,
    challengeCompleted: false
};


    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
            padding: '20px'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ 
                    color: '#333', 
                    fontSize: '32px',
                    margin: '20px 0'
                }}>
                    🎓 Personal Profile Card
                </h1>
                <p style={{ color: '#666', fontSize: '16px' }}>
                    Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
                </p>
            </div>
            
            <ProfileCard profile={sampleProfile} />
        </div>
    );
}

export default App;