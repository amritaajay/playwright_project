const{test,expect} = require('@playwright/test')
// getrequest
test('GET request-fetch use',async({request})=>{
    const response=await request.get('https://jsonplaceholder.typicode.com/users')
    // verify the status code
    expect(response.ok()).toBeTruthy()
    const body=await response.json()
    // to check user
    expect(body.length).toBeGreaterThan(0)

});

test('POST request-create a user',async({request})=>{
    const response=await request.post('https://jsonplaceholder.typicode.com/users',
    {
        data:{
         name: "Amrita",
         email:"abc@yahoo.com"

        }
    }
) 
expect(response.status()).toBe(201)
const responsebody= await response.json()
console.log(responsebody)
expect(responsebody.name).toBe("Amrita")
})

test('PATCH request-update a user',async({request})=>{
    const response=await request.patch('https://jsonplaceholder.typicode.com/users/1',
        {
            data:
            {
                email:'abc123@yahoo.com'    
            }

    }
    )
expect(response.status()).toBe(200)
const responsebody= await response.json()
console.log(responsebody)
expect(responsebody.email).toBe('abc123@yahoo.com')})


test('PUT request-update entire user',async({request})=>{
    const response=await request.patch('https://jsonplaceholder.typicode.com/users/2',
        {
            data:
            {
             name :'Anjali',
             username:'anj5',
             email:'anj5@gmail.com'
            }

    }
    )
expect(response.status()).toBe(200)
const responsebody= await response.json()
console.log(responsebody)
expect(responsebody.name).toBe('Anjali')})

test('Delete request-remove user',async({request})=>{
    const response=await request.delete('https://jsonplaceholder.typicode.com/users/2');
  // Verifying the status code is 200 OK     
expect(response.status()).toBe(200)
console.log('delete')});

