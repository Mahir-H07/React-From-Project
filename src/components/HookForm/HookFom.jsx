


import React from 'react';
import UseInputField from '../hooks/UseInput';


const HookFom = () => {
    const [name, nameOnChange] = UseInputField('');

    const [email, emailOnChange] = UseInputField('');

    const handleSubmit = e => {
        e.preventDefault();
        console.log('submit', name, email)
    }


    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input defaultValue={name} type="text" onChange={nameOnChange} />
                <br />
                <input type="email" onChange={emailOnChange} name="email" id="" />
                <br />
 
                <input type="submit" value="submit" />
                
                 </form>
        </div>
    );
};

export default HookFom;