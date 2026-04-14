/*BANK ACCOUNT   

REQUIREMENTS  

Create an object called account that has the following properties:  

-accountName, should be the data type string  
This property should contain the name of the account holder  

- balance, should be the data type number  
this property should contain the total amount of the account  

 - getBalance, should be a function  
this function should display the total amount of the account to the user  

 - deposit, also a function  
 this function should be able to deposit money onto the balance of the account  


 - withdrawal, also a function  
 this function should be able do withdraw money from the balance of the account  

  
 - getAccountName, function as well  
 this function should display the account holders name to the user  

  
 - accountError, same as above function  
 this one is a bit tricky... it's up to you to figure out how or what you should use this for.  

HINT: it's more a thinking poblem than a technical problem :)  */


//Version 1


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
       let amount;
       let isError = true;

        while (isError) {
          amount = parseFloat(prompt("Insert amount"));

          isError =
            isNaN(amount) ||
            amount == 0 ||
            amount < 20 ||
            amount > 1000;

            if (isError) {
              this.accountError();
            };
        }

        this.balance = this.balance + amount;
        alert(`Deposit succeeded. Your current balance is $${this.balance}`);
    },


    withdrawal: function () {
       let amount;
       let isError = true;

        while (isError) {
           amount = parseFloat(prompt("Insert amount"));

           isError =
            isNaN(amount) ||
            amount === 0 ||
            amount < 20 ||
            amount > 1000 ||
            amount > this.balance;

            if (isError) {
              this.accountError();
            };
        }

       this.balance = this.balance - amount;
       alert(`Withdrawal succeeded. Your current balance is now $${this.balance}`);

    },

    accountError : function(){
        alert("Invalid operation. Please enter a valid amount.");
    },


};


let running= true;

function atm(){

    while(running){
        const message = parseFloat(
            prompt(
                "Select a choice 1) See balance 2)Make a deposit 3)Make a withdrawal 4)Get an account name 5)Exit"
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

