
const createPerson = firstName => {
    return { firstName }
}

const greet = person => {
    console.log(`${person.firstName} says hello!!!!`)
}

module.exports = { createPerson, greet }