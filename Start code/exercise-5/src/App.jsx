import { Student } from "./data.js";


function App() {
  return (
  <>
      <><header className="Header">
      <h1 className="h1">Student Informations</h1>
      <p className="p">Here are the students information</p>
    </header>
    
    <main className="Main">
        <section className="Student">
          <ul className="Students" >
            { Student.map((student, index) => (<div className="StudentCard" key={index}>
              <h2>{student.firstName} {student.lastName}</h2>
              <p>{student.title}</p>
            </div>))}
          </ul>
        </section>
      </main></>
  </>
  ); 
}

export default App;
