function formatFullName(firstName, lastName) {
  if (!firstName || !lastName) {
    return "Invalid name input.";
  }

  if (typeof firstName !== "string" || typeof lastName !== "string") {
    return "Invalid name input.";
  }

  const formattedFirst =
    firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  const formattedLast =
    lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();

  return `${formattedLast}, ${formattedFirst}`;
}

function calculateTotalCost(price, quantity, taxRate, discount = 0) {
  if (
    typeof price !== "number" ||
    typeof quantity !== "number" ||
    typeof taxRate !== "number" ||
    typeof discount !== "number"
  ) {
    return "Invalid input.";
  }

  if (price < 0 || quantity < 0 || taxRate < 0 || discount < 0) {
    return "Invalid input.";
  }

  let subtotal = price * quantity;

  if (discount > 0) {
    subtotal -= discount;
  }

  const totalCost = subtotal * (1 + taxRate);
  return totalCost;
}

function checkEligibility(age, isEmployed) {
  if (typeof age !== "number" || typeof isEmployed !== "boolean") {
    return "Invalid input.";
  }

  if (age > 18 && isEmployed) {
    return "You are eligible for the program.";
  } else if (age > 18 && !isEmployed) {
    return "You are conditionally eligible for the program.";
  } else {
    return "You are not eligible for the program.";
  }
}
