// Classes concretas
/*class DebitCard {
  pay(type, amount) {
    console.log(`Pagando com ${type} no valor de R$ ${amount}`);
  }
}

class CreditCard {
  pay(type, amount) {
    console.log(`Pagando com ${type} no valor de R$ ${amount}`);
  }
}

// Código do cliente
function main() {
  const type = "credit card";

  let expenses;
  if (type === "debit card") {
    expenses = new DebitCard();
  } else if (type === "credit card") {
    expenses = new CreditCard();
  }

  expenses.pay(`${type}`, "R$ 500,00");
}

main();*/

// Classes concretas
class DebitCard {
  pay(type, amount) {
    console.log(`Pagando com ${type} no valor de R$ ${amount}`);
  }
}

class CreditCard {
  pay(type, amount) {
    console.log(`Pagando com ${type} no valor de R$ ${amount}`);
  }
}

// Creator abstrato com Factory Method
class CardFactory {
  createCard(type) {
    if (type === "debit card") {
      return new DebitCard();
    } else if (type === "credit card") {
      return new CreditCard();
    } else {
      throw new Error("Tipo de cartão inválido.");
    }
  }
}

// Código do cliente
function main() {
  const type = "credit card";

  const factory = new CardFactory();
  const expenses = factory.createCard(type);

  expenses.pay(type, "500,00");
}

main();

