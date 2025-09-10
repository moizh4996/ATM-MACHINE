
let correctPin = "1234"; 
let balance = 1000; 

function insertCard() {
  Swal.fire({
    icon: "info",
    title: "Card Inserted",
    text: "Please enter your PIN to continue.",
    confirmButtonText: "OK"
  }).then(() => {
    document.getElementById("cardScreen").classList.add("hidden");
    document.getElementById("pinScreen").classList.remove("hidden");
  });
}

function checkPin() {
  let pin = document.getElementById("pinInput").value;

  if (pin === correctPin) {
    Swal.fire({
      icon: "success",
      title: "Login Successful",
      text: "Welcome to your account!"
    });
    document.getElementById("pinScreen").classList.add("hidden");
    document.getElementById("menuScreen").classList.remove("hidden");
    document.getElementById("pinInput").value = "";
  } else {
    Swal.fire({
      icon: "error",
      title: "Invalid PIN",
      text: "Please try again!"
    });
  }
}

function balanceInquiry() {
  Swal.fire({
    icon: "info",
    title: "Balance Inquiry",
    text: `💰 Current Balance: $${balance}`
  });
}

function cashWithdrawal() {
  Swal.fire({
    title: "Cash Withdrawal",
    input: "number",
    inputLabel: "Enter amount to withdraw",
    inputAttributes: {
      min: 1
    },
    showCancelButton: true,
    confirmButtonText: "Withdraw"
  }).then(result => {
    if (result.isConfirmed) {
      let amount = parseInt(result.value);
      if (amount > 0 && amount <= balance) {
        balance -= amount;
        Swal.fire("✅ Success", `Withdrawn $${amount}. Remaining Balance: $${balance}`, "success");
      } else if (amount > balance) {
        Swal.fire("⚠️ Insufficient Balance", "You don’t have enough funds.", "warning");
      } else {
        Swal.fire("❌ Invalid Amount", "Please enter a valid number.", "error");
      }
    }
  });
}

function cashDeposit() {
  Swal.fire({
    title: "Cash Deposit",
    input: "number",
    inputLabel: "Enter amount to deposit",
    inputAttributes: {
      min: 1
    },
    showCancelButton: true,
    confirmButtonText: "Deposit"
  }).then(result => {
    if (result.isConfirmed) {
      let amount = parseInt(result.value);
      if (amount > 0) {
        balance += amount;
        Swal.fire("✅ Success", `Deposited $${amount}. New Balance: $${balance}`, "success");
      } else {
        Swal.fire("❌ Invalid Amount", "Please enter a valid number.", "error");
      }
    }
  });
}

function cancelTransaction() {
  Swal.fire({
    icon: "info",
    title: "Transaction Cancelled",
    text: "Please insert your card again."
  }).then(() => {
    document.getElementById("menuScreen").classList.add("hidden");
    document.getElementById("cardScreen").classList.remove("hidden");
  });
}
