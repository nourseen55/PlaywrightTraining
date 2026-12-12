export const loginData = [
    {
        testCase: 'Valid Login',
        username: 'tomsmith',
        password: 'SuperSecretPassword!',
        expected: 'success'
    },
    {
        testCase: 'Invalid Username',
        username: 'wrong',
        password: 'wrong!',
        expected: 'Your username is invalid!'
    },
    {
        testCase: 'Invalid Password',
        username: 'tomsmith',
        password: 'wrong!',
        expected: 'Your password is invalid!'
    }
];