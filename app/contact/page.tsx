"use client";

import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import Header from '../header';

export default function Contact() {
    const formRef = useRef({} as HTMLFormElement);
    const [submitted, setSubmitted] = React.useState(false);
    function sendEmail(e: React.SyntheticEvent) {
        e.preventDefault();
        setSubmitted(true);
        const form = e.target as HTMLFormElement;

        emailjs
            .sendForm('service_81d1khb', 'template_hyjyqsd', form, {
                publicKey: 'nLfLEYU36w7BJx6c1'
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                },
                (error) => {
                    console.log('FAILED...', error.text);
                },
            );
    }

    return (
    <div>
        <main className="w-full items-center justify-between pt-8 pb-8 px-16 bg-background sm:items-start">
        <Header />
            {!submitted ? (
                <div className="flex flex-col min-h-screen justify-center items-center">
                    <h1 className="text-4xl font-title text-foreground leading-tight text-center p-4">Reach out!</h1>
                    <form ref={formRef} className="w-2/3 md:w-1/3 space-y-8 flex flex-col items-center justify-center text-left" onSubmit={sendEmail}>
                        <div className="w-full bg-white border-4 border-midground text-midground dark:text-background font-body p-2 rounded-md">
                            <input className="w-full" type="email" name="email" placeholder="Your Email" required />
                        </div>
                        <div className="w-full bg-white border-4 border-midground text-midground dark:text-background font-body p-2 rounded-md">
                            <input className="w-full" type="text" name="name" placeholder="Your Name" required />
                        </div>
                        <div className="w-full bg-white border-4 border-midground text-midground dark:text-background font-body p-2 rounded-md">
                            <input className="w-full" type="text" name="title" placeholder="Subject of Your Message" required />
                        </div>
                        <div className="w-full bg-white border-4 border-midground text-midground dark:text-background font-body p-2 rounded-md">
                            <textarea className="w-full" name="message" placeholder="Your Message" required />
                        </div>
                        <div className="rounded-xl bg-foreground text-background delay:150 duration:300 ease-in-out hover:-translate-y-1 hover:translate-x-1 hover:scale-110 hover:bg-midground shadow-md w-1/4 p-2 font-title text-center">
                            <button type="submit">Send</button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="flex flex-col min-h-screen justify-center items-center">
                    <h1 className="text-4xl font-title text-foreground leading-tight text-center p-4">Thank you for reaching out!</h1>
                    <div className="rounded-xl bg-foreground text-background delay:150 duration:300 ease-in-out hover:-translate-y-1 hover:translate-x-1 hover:scale-110 hover:bg-midground shadow-md w-1/4 p-2 font-title text-center">
                        <button onClick={() => setSubmitted(false)}>I have more to say!</button>
                    </div>
                </div>
            )}
            </main>
        </div>
    );
}