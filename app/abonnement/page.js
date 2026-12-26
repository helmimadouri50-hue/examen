"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object({

  nom: yup
    .string()
    .required("Nom obligatoire"),


  email: yup
    .string()
    .email("Email invalide")
    .required("Email obligatoire"),


  password: yup
    .string()
    .min(4, "Minimum 4 caractères")
    .required("Mot de passe obligatoire"),


  confirmPassword: yup
    .string()
    .oneOf(
      [yup.ref("password")],
      "Les mots de passe ne correspondent pas"
    )
    .required("Confirmation obligatoire"),


  conditions: yup
    .boolean()
    .oneOf(
      [true],
      "Vous devez accepter les conditions"
    ),

});


export default function Abonnement() {


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({

    resolver: yupResolver(schema),

  });



  function onSubmit(data) {

    console.log(data);

    alert("Inscription réussie");

  }



  return (

    <main className="p-10">


      <h1 className="text-4xl text-primaire font-titre text-center">
        Abonnement
      </h1>



      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-xl mx-auto mt-8 space-y-4"
      >


        <input
          {...register("nom")}
          placeholder="Nom"
          className="w-full border p-3 rounded"
        />

        <p className="text-red-500">
          {errors.nom?.message}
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
          type="password"
          {...register("password")}
          placeholder="Mot de passe"
          className="w-full border p-3 rounded"
        />

        <p className="text-red-500">
          {errors.password?.message}
        </p>




        <input
          type="password"
          {...register("confirmPassword")}
          placeholder="Confirmation mot de passe"
          className="w-full border p-3 rounded"
        />


        <p className="text-red-500">
          {errors.confirmPassword?.message}
        </p>




        <label className="flex gap-2">

          <input
            type="checkbox"
            {...register("conditions")}
          />

          J&apos;accepte les conditions

        </label>


        <p className="text-red-500">
          {errors.conditions?.message}
        </p>




        <button
          className="bg-secondaire text-white px-6 py-3 rounded"
        >
          S&apos;abonner
        </button>


      </form>


    </main>

  );
}