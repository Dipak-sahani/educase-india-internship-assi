
import styles from '../css/Register.module.css'

import styles2 from '../css/LandingPage.module.css'
import Button from '../components/Button';
import { Link } from 'react-router-dom';

export default function CreateAccountForm() {
  return (
    <div className={styles2.screen}>
     
        <h2 className={styles.heading}>
          Create your PopX account
        </h2>
        
        <div className={`${styles.marryDoe} top-[155px] `}>
Marry Doe
        </div>
        <div className={`${styles.marryDoe} top-[224px] `}>
Marry Doe
        </div>
        <div className={`${styles.marryDoe} top-[293px] `}>
Marry Doe
        </div>
        <div className={`${styles.marryDoe} top-[362px] `}>
Marry Doe
        </div>
        <div className={`${styles.marryDoe} top-[431px] `}>
Marry Doe
        </div>
        <form className="">
          {/* Full Name */}
          <div>
            <label className={`${styles.labelText} top-[131px] w-[65px]`}>
              <h1 className='w-[60px] '>Full Name <h1 className='text-[#DD4A3D] w-[6px] left-[60px] top-0 absolute'>*</h1></h1>
            </label>
            <input
              type="text"
              
              className={`${styles.inputBrd} top-[140px] left-[20px] `}
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className={`${styles.labelText} top-[200px] w-[95px] `}>
                <h1 className='w-[90px]'>Phone number<h1 className='text-[#DD4A3D] w-[6px] left-[89px] top-0 absolute'>*</h1></h1>
              
            </label>
            <input
              type="tel"
             
              className={`${styles.inputBrd} top-[209px] left-[20px] `}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className={`${styles.labelText} top-[269px] w-[90px] flex`}>
              <h1 className='w-[85px]'>Email address<h1 className='text-[#DD4A3D] w-[6px] left-[84px] top-0 absolute'>*</h1></h1>
            </label>
            <input
              type="email"
              className={`${styles.inputBrd} top-[278px] left-[20px] `}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className={`${styles.labelText} top-[338px] w-[68px] `}>
             <h1 className='w-[62px]'>Password<h1 className='text-[#DD4A3D] w-[6px] left-[62px] top-0 absolute'>*</h1></h1>
            </label>
            <input
              type="password"
              className={`${styles.inputBrd} top-[347px] left-[20px] `}
              required
            />
          </div>

          {/* Company Name */}
          <div>
            <label className={`${styles.labelText} top-[407px] w-[97px] `}>
              Company name
            </label>
            <input
              type="text"
              className={`${styles.inputBrd} top-[416px] left-[20px] `}
            />
          </div>

          {/* Are you an Agency? */}
          <div className={`${styles.agencyText}`}>
            <label >
              Are you an Agency?<span className='text-red-700'>*</span>
            </label>

            <div className="flex gap-2  absolute bottom-0">
                <input className='size-[22px]'  type="radio" name="agency" value="yes" required defaultChecked={true} />
              <label className="">
                
                <h1 className='w-[23px] h-[17px]'>Yes</h1>
              </label>
                <input className='size-[22px]' type="radio" name="agency" value="no" />

              <label className="">
                <h1 className='w-[18px] h-[17px]'>No</h1>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <Link to='/profile'>
          <Button variant='primaryV2'>
            <h1 className={`${styles.creatAccBtnText} w-[120px] h-[19px] `}>Create Account</h1>
          </Button>
          </Link>
        </form>
      
    </div>
  );
}
