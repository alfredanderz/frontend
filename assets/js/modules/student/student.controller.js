let students = [];
let student = {};

const findAllStudents = async () => {
  let body = document.getElementById("section");
  let content = "";
  let row = "";

  await fetch(`${API_URL}/user`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  })
    .then((response) => response.json())
    .then((result) => {
      const { data, error } = result;
      if (data.length !== 0) {
      } else {
        content = ` <div class="alert alert-secondary rounded-4">
                <span> resgits aquo</span>
              </div>`;
      }

      body.innerHTML = content;
    })
    .catch(console.log);
};

const genetareTable = (data) => {
  let rows = "";
  data.forEach((item, index) => {
    rows += ` <tr>   
                      <td>${index + 1}</td>
                      <td>${item.student.fullname} </td>
                      <td>${item.student.matricula} </td>
                      <td>${item.email} </td>
                      <td>botones </td>
                      <td>
                        <button class="btn btn-danger"> <i class="bi bi-trash"></i> trass</button>
                        <button class="btn btn-primary"> <i class="bi bi-trash"></i>pensil</button>
                      </td>

                    </tr>`;
  });
  return ` <div class="table-responsive">
                <table class="table table-hover table-striped">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Nombre completo</th>
                      <th scope="col">Matrícula</th>
                      <th scope="col">Correo</th>
                      <th scope="col">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                ${rows}
                  </tbody>
                </table>
              </div>`;
};

(async () => {
  await findAllStudents();
})();
