
  let originalTotal = 500;

  function applyCoupon() {
    const coupon = document.getElementById("couponInput").value.trim();
    let discount = 0;

    if (coupon === "SAVE100") {
      discount = 100;
    } else {
      alert("Invalid coupon code!");
      return;
    }

    let newTotal = originalTotal - discount;
    if (newTotal < 0) newTotal = 0;

    document.getElementById("total").innerText = "₹" + newTotal;
  }

  function proceedToCheckout() {
    const totalText = document.getElementById("total").innerText;
    alert("Proceeding to checkout. Final total: " + totalText);
  }

  function goToShop() {
    window.location.href = "shop.html"; 
  }
