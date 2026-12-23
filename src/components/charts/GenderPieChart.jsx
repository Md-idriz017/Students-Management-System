import { Pie } from "react-chartjs-2";

export default function GenderPieChart({students, darkMode}){
  const genderCount = {
    male : 0,
    female : 0
  };

  students.forEach((stu) => {
    if(stu.sex.toLowerCase() === 'male') genderCount.male++;
    else if(stu.sex.toLowerCase() === 'female') genderCount.female++;
  });

  const options = {
    plugins : {
      legend : {
        labels : {
          color : darkMode ? 'white' : 'black',
          font : {
            size : 13
          },
          padding : 15
        }      
      }
    }
  };

  const data = {
    labels : ["Male", "Female"],
    datasets: [{
      data : [genderCount.male, genderCount.female],
      backgroundColor : ['green', '#ff0080'],
      borderColor : '#fff',
      borderWidth: 1
    }]
  };

  return <Pie data={data} options={options}/>
}