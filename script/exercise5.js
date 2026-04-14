
//Bank account - Version 2

const bankAccount = {
    accountName :"John Smith",
    balance : 10000 , 

    getBalance : function() {
        alert(`your balance is $${this.balance}`);
        
    },

    getAccountName : function(){
        alert(`your account name is ${this.accountName}`);

    },


    deposit: function (){
        let amount = this.getValidAmount();

        this.balance = this.balance + amount;
        alert(`Deposit succeeded. Your current balance is $${this.balance}`);
    },


    withdrawal: function () {
       let amount;
       let isError = true;

        while (isError) {
           amount = this.getValidAmount();

           isError = amount > this.balance;

            if (isError) {
              this.accountError();
            };
        }

       this.balance = this.balance - amount;
       alert(`Withdrawal succeeded. Your current balance is now $${this.balance}`);

    },

    getValidAmount: function () {
        let amount;
        let isError = true;
        
        while (isError) {
            amount = parseFloat(prompt("Insert amount"));

            isError =
            isNaN(amount) ||
            amount === 0 ||
            amount < 20 ||
            amount > 1000;

            if (isError) {
             this.accountError();
            }
        }
        
        return amount;

    },

    accountError : function(){
        alert("Invalid operation. Please enter a valid amount.");
    },


};


let running = true;

function atm(){

    while(running){
        const message = parseFloat(
            prompt(
                "Select a choice 1)See balance 2)Make a deposit 3)Make a withdrawal 4)Get an account name 5)Exit"
            )
        );



       switch (message){

        case 1 : bankAccount.getBalance();
        break;
        case 2 : bankAccount.deposit();
        break;
        case 3 : bankAccount.withdrawal();
        break;
        case 4 : bankAccount.getAccountName();
        break;
        case 5 : running = false;
            alert("Goodbye!");
        break;

        default:
          bankAccount.accountError();
        }
    }

};

atm();