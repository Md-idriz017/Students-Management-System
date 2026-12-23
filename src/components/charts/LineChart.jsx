import { Line } from "react-chartjs-2";

export default function LineChart({ students, darkMode }) {
  const dateCounts = {};

  students.forEach((stu) => {
    const date = new Date(stu.createAt).toLocaleDateString();

    dateCounts[date] = (dateCounts[date] || 0) + 1;
  });

  const options = {
    plugins: {
      legend: {
        labels: {
          color: darkMode ? 'white' : 'black',
          font: {
            size: 13
          }
        }
      }
    },

    scales: {
      x: {
        ticks: {
          color: darkMode ? 'white' : 'black',
          font : {
            size : 12
          }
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
    maintaintAspectRatio: false
  };

  const data = {
    labels: Object.keys(dateCounts),
    datasets: [
      {
        label: 'Student Growth',
        data: Object.values(dateCounts),
        borderColor: '#4f46e5',
        fill: false,
        borderWidth: 2
      }
    ]
  };

  return <Line data={data} options={options} />
}