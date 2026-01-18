 describe('Проверка авторизации', function () {

   it('Проверка покупки нового аватара для тренера', function () {
        cy.visit('https://pokemonbattle.ru/login'); // зашли на сайт
        cy.get('#k_email').type('USER_LOGIN');
        cy.get('#k_password').type('USER_PASSWORD');

        cy.get('.MuiButton-root').click();

        cy.get('.header_card_trainer').click(); // нажал на кнопку тренера
        cy.get('[data-qa="shop"]').click(); // нажал на кнопку смены аватара

        cy.get('.available > button').first().click(); // кликаем на первый доступный аватар

        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4620869113632996'); // вводим номер карты
        cy.get(':nth-child(1) > .style_1_base_input').type('1226'); // вводим врок действия карты
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125'); // вводим CVV карты

        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('NAME'); // вводим имя владельца
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // нажимаем кнопку оплатить

        cy.get('.style_1_base_input').type('56456');
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();

        cy.get('.payment_form_card_form').contains('Покупка прошла успешно').should('be.visible');

          
    })  

    
})

