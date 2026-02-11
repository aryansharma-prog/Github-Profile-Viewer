import { useEffect, useState } from "react";

function Body(){

   const [Profile, setProfile] = useState([]);
   const [numberofProfile, setnumberofProfile] = useState("");

   async function generateProfile(count){
      try {
         // Use per_page only
         const response = await fetch(
            `https://api.github.com/users?per_page=${count || 10}`
         );

         const data = await response.json();

         if (Array.isArray(data)) {
            setProfile(data);
         } else {
            console.log("API returned:", data);
            setProfile([]);
         }

      } catch (err) {
         console.error(err);
         setProfile([]);
      }
   }

   useEffect(()=>{
      generateProfile(10);
   },[]);

   return (
      <div className="but">

         <input
            type="text"
            className="inpu"
            placeholder="Enter number of profiles"
            value={numberofProfile}
            onChange={(e)=>setnumberofProfile(e.target.value)}
         />

         <button
            onClick={()=>generateProfile(Number(numberofProfile) || 10)}
         >
            Search Profile
         </button>

         <div className="profiles">
            {Array.isArray(Profile) && Profile.map((value)=>(
               <div key={value.id} className="cards">
                  <img src={value.avatar_url} alt="avatar" />
                  <h2>{value.login}</h2>
                  <a href={value.html_url} target="_blank" rel="noreferrer">
                     Profile
                  </a>
               </div>
            ))}
         </div>

      </div>
   )
}

export default Body;
