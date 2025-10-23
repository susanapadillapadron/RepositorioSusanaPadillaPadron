const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');

jest
    .dontMock('fs');

describe('devmatch', function () {
    beforeEach(() => {
        document.documentElement.innerHTML = html.toString();
    });

    afterEach(() => {
        // restore the original func after test
        jest.resetModules();
    });

    it('check_pricing', function () {
        const prices = document.querySelectorAll("#pricing h3")
        const descriptions = document.querySelectorAll("#pricing h5")

        // Check the first box
        expect(prices[0]).toBeTruthy();
        expect(prices[0].innerHTML).toBe("$499.00");
        expect(descriptions[0]).toBeTruthy();
        expect(descriptions[0].innerHTML).toBe("Professional Development Bundle");

        expect(prices[1]).toBeTruthy();
        expect(prices[1].innerHTML).toBe("$550.00");
        expect(descriptions[1]).toBeTruthy();
        expect(descriptions[1].innerHTML).toBe("Institutional Collaboration Package");

        expect(prices[2]).toBeTruthy();
        expect(prices[2].innerHTML).toBe("$999.00");
        expect(descriptions[2]).toBeTruthy();
        expect(descriptions[2].innerHTML).toBe("Lifetime Learning Membership");
    });

    it('delete_404', function () {
        const menuOptions = document.querySelectorAll("#navbarCollapse .dropdown-menu a");
        expect(menuOptions[0].innerHTML).toBe("Our Team");
        expect(menuOptions[1].innerHTML).toBe("Testimonial");
        expect(menuOptions.length).toBe(2);
    });

    it('newsletter', function () {
        // type into textbox, and trigger change event
        const inputElement = document.querySelector(".footer input")
        inputElement.value='Salesforce'
        inputElement.dispatchEvent(new CustomEvent('change'))

        // click the sign up button
        const oldContent = document.querySelector(".footer button")
        expect(oldContent.innerHTML).toBe("SignUp");
        document.querySelector(".footer button").click()

        // Now check the change happened:
        const newContent = document.querySelector(".footer button")
        expect(newContent.innerHTML).toBe("OK");
    });

});
