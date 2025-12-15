document.addEventListener("DOMContentLoaded", () => {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const cartContainer = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");
  const checkoutBtn = document.getElementById("checkout-btn");
  const emptyMsg = document.getElementById("empty-cart");

  function renderCart() {
    cartContainer.innerHTML = "";
    if(cart.length===0){
      emptyMsg.style.display="block";
      totalPriceEl.textContent="$0";
      return;
    }
    emptyMsg.style.display="none";

    cart.forEach((item,index)=>{
      const row = document.createElement("div");
      row.className="cart-row";
      row.innerHTML=`
        <img src="${item.thumbnail}" width="50">
        <div>${item.title}</div>
        <div>$${item.price}</div>
        <button class="plus">+</button>
        <span>${item.qty||1}</span>
        <button class="minus">-</button>
        <button class="remove">✖</button>
      `;
      row.querySelector(".plus").onclick = ()=>changeQty(index,1);
      row.querySelector(".minus").onclick = ()=>changeQty(index,-1);
      row.querySelector(".remove").onclick = ()=>removeItem(index);
      cartContainer.appendChild(row);
    });

    updateTotal();
  }

  function changeQty(index,amount){
    cart[index].qty=(cart[index].qty||1)+amount;
    if(cart[index].qty<=0) cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    renderCart();
  }

  function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    renderCart();
  }

  function updateTotal(){
    let total=0;
    cart.forEach(item=>total+=(item.price*(item.qty||1)));
    totalPriceEl.textContent=`$${total.toFixed(2)}`;
  }

  checkoutBtn?.addEventListener("click", ()=>{
    if(cart.length===0) return alert("Cart is empty");
    alert("✅ Order placed successfully!");
    cart=[];
    localStorage.removeItem("cart");
    renderCart();
  });

  renderCart();

});
