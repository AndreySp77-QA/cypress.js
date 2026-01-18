 describe('Проверка авторизации', function () {

   it('Верный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#mail').type('german@dolnikov.ru'); // ввел верный логин
        cy.get('#pass').type('qa_one_love1'); // ввел верный пароль
        cy.get('#loginButton').click(); // нажал войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден пользователю   
    })  

     it('Восстановление пароля', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт
        cy.get('#forgotEmailButton').click();
        cy.get('#mailForgot').type('german@dolnikov.ru');
        cy.get('#restoreEmailButton').click();
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');   

    })  

     it('Ввел правильный логин и неверный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#mail').type('german@dolnikov.ru');
        cy.get('#pass').type('qa_one_love2');

        cy.get('#loginButton').click();

        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
          

    })
    it('Ввел неправильный  логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#mail').type('bopman@dolnikov.ru');
        cy.get('#pass').type('qa_one_love1');

        cy.get('#loginButton').click();

        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
          

    })

    
    it('Ввел логин без @ и верный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#mail').type('germandolnikov.ru');
        cy.get('#pass').type('qa_one_love1');

        cy.get('#loginButton').click();

        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
          
    })

    it('Проверка на приведение к строчным буквам в логине', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#mail').type('GerMan@Dolnikov.ru');
        cy.get('#pass').type('qa_one_love1');

        cy.get('#loginButton').click();

        cy.get('#messageHeader').contains('Авторизация прошла успешно');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
          
    })

    
})




