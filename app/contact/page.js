"use client";


import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";



const schema = yup.object({

  name: yup
    .string()
    .min(4, "Minimum 4 caractères")
    .required("Nom obligatoire"),


  email: yup
    .string()
    .email("Email invalide")
    .required("Email obligatoire"),


  telephone: yup
    .string()
    .matches(
      /^[0-9]{8}$/,
      "Le téléphone doit contenir exactement 8 chiffres"
    )
    .required("Téléphone obligatoire"),


  message: yup
    .string()
    .max(30, "Maximum 30 caractères")
    .required("Message obligatoire"),


});



export default function Contact() {


  const {
    register,
    handleSubmit,
    formState:{errors}
  } = useForm({

    resolver:yupResolver(schema)

  });



  function onSubmit(data){

    console.log(data);

    alert("Message envoyé");

  }



  return (

    <main className="p-10">


      <h1 className="text-4xl text-primaire font-titre text-center">
        Contact
      </h1>



      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-xl mx-auto mt-8 space-y-4"
      >


        <input
          {...register("name")}
          placeholder="Nom"
          className="w-full border p-3 rounded"
        />

        <p className="text-red-500">
          {errors.name?.message}
        </p>




        <input
          {...register("email")}
          placeholder="Email"
          className="w-full border p-3 rounded"
        />

        <p className="text-red-500">
          {errors.email?.message}
        </p>




        <input
          {...register("telephone")}
          placeholder="Téléphone"
          className="w-full border p-3 rounded"
        />

        <p className="text-red-500">
          {errors.telephone?.message}
        </p>




        <textarea
          {...register("message")}
          placeholder="Message"
          className="w-full border p-3 rounded"
        />


        <p className="text-red-500">
          {errors.message?.message}
        </p>




        <button
          className="bg-primaire text-white px-6 py-3 rounded"
        >
          Envoyer
        </button>


      </form>


    </main>

  );
}