// let Add = () => {
//   let anwser = document.querySelector("#correct");
//   anwser.style.backgroundColor = 'green';
//   anwser.style.fontSize = '2rem'
//   anwser.style.color = 'red'
// };

let phones = [
  { name: "iphone x", price: 200, qty: 5 },
  { name: "iphone 11", price: 300, qty: 15 },
  { name: "iphone 12", price: 400, qty: 8 },
];

let showPhones = () => {
  let tbody = document.querySelector("table tbody");
  tbody.innerHTML = "";
  phones.forEach((el, index) => {
    tbody.innerHTML += `<tr>
    <td>${index + 1}</td>
    <td>${el.name}</td>
    <td>${el.price}</td>
    <td>${el.qty}</td>
    <td>${el.qty * el.price}</td>
    <td><button class="btn btn-warning">Edit phone</button>
    <button onclick="RemovePhone(${index})" class="btn btn-danger">Remove phone</button>
    </td>
    </tr> `;
  });
};

let RemovePhone = (indexToDelete) => {
  let RemoveCondirmed = confirm("are you shore delete phone");
  if (RemoveCondirmed == true) {
    phones.splice(indexToDelete, 1);
    showPhones();
  }
};
let addPhone = () => {
  let namePhone = document.querySelector("#namePhone");
  let pricePhone = document.querySelector("#pricePhone");
  let Qtyphone = document.querySelector("#qtyphone");
  let newPhone = {
    name: namePhone.value,
    price: +pricePhone.value,
    qty: +Qtyphone.value,
  };
  phones.push(newPhone);
  showPhones();
  namePhone.value = '';
  pricePhone.value = '';
  Qtyphone.value = '';
};
