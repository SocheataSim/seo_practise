
'use client'

import { redirect } from "next/navigation";
// email, lastName 

import { useForm } from "react-hook-form";

type RegisterRequestType = {
  firstName: string;
  lastName: string;
  age: number;
}

export default function RegisterFormComponent() {
  // register(ទាញតម្លៃចេញពីការ input របស់អ្នកប្រើប្រាស់), 
  // handleSubmit(logic ដែលប្រើប្រាស់សម្រាប់ ​​handle ទិន្នន័យដែលទទួលបានពីការវាយបញ្ចូល), 
  // formState(handle ទៅលើ Error ដែលកើតមាននៅក្នុង form)
  // 1. intialize object of useForm
  const {
    register,
    handleSubmit,
    formState: { errors },
    resetField
  } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      age: 0
    }
  });

  // 2. function to handle the submit logic 
  const handleRegister = async (userRequest: RegisterRequestType) => {
    //  logic all process 
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(userRequest),
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      
      if(response.ok){
        console.log("Redirect....");
        redirect('/login')
      }
       console.log(`===> After Login: `,data)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <form onSubmit={handleSubmit(handleRegister)}>
      {/* firstName */}
      <label htmlFor="firstName">firstName: </label>
      <input type="text"
        className="border "
        {...register('firstName')}
      />
      {errors.firstName && <p role="alert">{errors.firstName.message}</p>}
      <br /><br />

      {/* lastName */}
      <label htmlFor="lastName">lastName</label>
      <input type="text"
        className="border "
        {...register('lastName')}
      />
      {errors.lastName && <p role="alert">{errors.lastName.message}</p>}

      <br /><br />

      {/* age */}
      <label htmlFor="age">Age</label>
      <input type="number"
        className="border "
        {...register('age')}
      />
      {errors.age && <p role="alert">{errors.age.message}</p>}

      <br /><br />

      {/* btn submit */}
      <button type="submit" className="border bg-blue-500"> Register </button>
    </form>
  )
}
