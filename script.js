const results = [
  {
    election: "Lok Sabha",
    candidate: "Rahul Sharma",
    party: "ABC Party",
    votes: 520000,
    status: "Won"
  },
  {
    election: "Lok Sabha",
    candidate: "Amit Verma",
    party: "XYZ Party",
    votes: 480000,
    status: "Lost"
  }
];

const tbody = document.getElementById("resultBody");

results.forEach(r => {
  const row = `
    <tr>
      <td>${r.election}</td>
      <td>${r.candidate}</td>
      <td>${r.party}</td>
      <td>${r.votes}</td>
      <td>${r.status}</td>
    </tr>
  `;
  tbody.innerHTML += row;
});
