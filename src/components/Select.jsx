import React, {useId} from 'react';

function Select({
    options,
    label,
    className='',
    ...props

},ref){
    const id = useId();
    return (
        <div className='w-full '>
            {/* // label */}
            {label && <label htmlfor={id} className=''></label>}

            {/* // select */}
            <select className={`py-3 px-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`} id={id} {...props} ref={ref}>
                {/* // options -- map through options[conditional] */}

                {options?.map((option) => {
                    <option key={option} value={option}>{option}</option>
                })}
                
            </select>

            


        </div>


    )

}

export default React.forwardRef(Select);
