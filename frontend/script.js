const urlToken = "https://pro.shalom.pe/login?origin=WEB";

async function getToken() {
  const response = await fetch("http://localhost:3000", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: "Jose",
      password: "Luis",
    }),
  });

  if (!response.ok) {
    throw new Error(`Error al obtener el token: ${response.status}`);
  }

  const data = response.text();

  return data;
  /*  if (!response.ok) {
    throw new Error(`Error al obtener el token: ${response.status}`);
  }

  const data = response.text();

  return data;*/
}

/*const buttonToken = document.getElementById("getToken");
buttonToken.addEventListener("click", () => {
  const token = getToken();
  const showData = document.getElementById("showData");
  showData.innerHTML = token;
});*/
