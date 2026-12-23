import { Bar } from "react-chartjs-2";

export default function BarChart({ students, darkMode }) {

  const courseCounts = {};

  students.forEach((stu) => {
    const course = stu.course.toUpperCase();
    courseCounts[course] = (courseCounts[course] || 0) + 1;
  });

  const options = {
    plugins: {
      legend: {
        labels: {
          color: darkMode ? 'white' : 'black',
          font: {
            size: 14
          }
        }
      }
    },

    scales: {
      x: {
        ticks: {
          color: darkMode ? 'white' : 'black'
        },

        grid: {
          color: darkMode ? '#444' : '#ccc'
        },

        border: {
          color: darkMode ? 'white' : 'black'
        }
      },

      y: {
        ticks: {
          color: darkMode ? 'white' : 'black'
        },

        grid: {
          color: darkMode ? '#444' : '#ccc'
        },

        border: {
          color: darkMode ? 'white' : 'black'
        }
      }

    },
    responsive: true,
    maintainAspectRatio: false
  };

  const data = {
    labels: Object.keys(courseCounts),
    datasets: [
      {
        label: 'Student per Course',
        data: Object.values(courseCounts),
        backgroundColor: [
          '#4f46e5', '#16a34a', '#f59e0b', 'red', 'black', 'gray',
          'darkblue'
        ]
      }
    ]
  };

  return <Bar data={data} options={options} />;
}