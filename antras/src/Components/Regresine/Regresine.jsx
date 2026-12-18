import React,{useEffect} from 'react';
import './Regresine.css'

function Regresine() {

 useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
       <main className='min-h-screen pt-8 bg-black font-serif '>
                <section className='container m-auto p-52 max-sm:p-8 '>
                        <h1 className='text-4xl mb-20 text-center text-orange-500'>Regresinė Hipnoterapija</h1>

                        <div className='text-2xl flex justify-center flex-wrap py-16 text-orange-500'>
                            🌀 Regresinė Hipnoterapija su Neringa Melisa – Tavo vidinės kelionės pradžia
                        </div>

                        <div className='text-xl flex justify-center flex-wrap py-16 text-orange-300 '>
                            Ar jauti, kad tavyje slypi skauduliai, kuriems sunku rasti žodžių? Galbūt nešiojiesi senas emocines traumas, netektis ar skaudžias patirtis, kurios iki šiol veikia tavo gyvenimą?
                        </div>

                        <div className='text-xl flex-wrap py-16 text-orange-300 '>
                            Aš esu <span>Neringa Melisa</span>, regresinės hipnoterapijos praktikė. Jau daugiau nei <span>penkerius metus</span> einu šiuo keliu –
                             per <span>asmenines ir profesines giliausias praktikas</span>, transformacijas ir mokymąsi. Mano darbas gimsta iš autentiškos patirties, širdies ir nuoširdaus noro padėti kitiems susitikti su savimi.
                        </div>

                        <div className='text-xl flex-wrap py-16 text-orange-300 '>
                            Regresinė hipnoterapija – tai ne tik kelionė į pasąmonę. Tai <span>gilių traumų gydymas</span>, <span>savęs priėmimas</span> ir <span>vidinės pusiausvyros atkūrimas</span>. Tai švelni, bet stipri terapinė patirtis, padedanti:
                        </div>


                        <div className=''>
                        <div className='text-xl flex-wrap py-3  text-orange-300 '>
                            ✨ Paleisti emocines žaizdas iš vaikystės ar ankstesnių gyvenimų
                        </div>
                        <div className='text-xl flex-wrap py-3  text-orange-300 '>
                            ✨ Išgyventi ir priimti <span>netektį</span> – artimo žmogaus, santykių ar savęs dalies
                        </div>
                        <div className='text-xl flex-wrap py-3  text-orange-300 '>
                            ✨ <span>Atstatyti vidinę būseną po sunkių ligų</span>, tokių kaip <span>vėžys</span>, kai kūnas gyja, o siela vis dar ieško ramybės
                        </div>
                        <div className='text-xl flex-wrap py-3 text-orange-300 '>
                            ✨ Rasti <span>atsakymus</span>, kurių protas nepajėgia pasiekti, bet širdis ilgisi
                        </div>
                        <div className='text-xl flex-wrap py-3 text-orange-300 '>
                            ✨ Užmegzti ryšį su savo <span>vidine išmintimi</span>, siela ir gyvenimo kryptimi
                        </div>
                        </div>

                        <div className='text-xl flex-wrap py-16 text-orange-300 '>
                            Per šiuos metus sutikau daugybę žmonių, kuriems padėjau atgauti save – su pagarba jų istorijoms, skausmui ir šviesai. Tai – mano misija.
                        </div>

                        <div className='text-2xl flex justify-center flex-wrap py-16 text-orange-500'>
                            🌿 Kviečiu tave į kelionę į save
                        </div>

                         <div className='text-xl flex-wrap py-3 text-orange-300 '>
                            Jei jauti vidinį kvietimą, aš esu čia – palaikyti, išgirsti ir padėti tau žengti pirmą žingsnį.
                        </div>

                         <div className='text-xl flex-wrap py-3 pb-16 text-orange-300 '>
                            Kviečiu į <span>nemokamą įvadinį pokalbį</span>, kuriame galėsime pasikalbėti apie tavo situaciją ir pažiūrėti, kaip regresinė hipnoterapija galėtų tau padėti.
                        </div>

                        <h2 className='text-2xl flex-wrap py-2 text-orange-500'
                        >Neringa Melisa
                        </h2>
                        <div className='text-xl flex-wrap py-2 text-orange-300 '>
                            Regresinės hipnoterapijos praktikė
                        </div>
                        <div className='text-xl flex-wrap py-2 text-orange-300 '>
                            📩 medussielai@gmail.com
                        </div>
                      
                        

                </section>
        </main>
    )
}

export default Regresine

