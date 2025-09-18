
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
        
        <form className="">
          {/* Full Name */}
          <div>
            <label className={`${styles.labelText} top-[131px] w-[65px] `}>
              Full Name<span className='text-red-700'>*</span>
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className={`${styles.inputBrd} top-[140px] left-[20px] `}
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className={`${styles.labelText} top-[200px] w-[95px] `}>
              Phone number<span className='text-red-700'>*</span>
            </label>
            <input
              type="tel"
              placeholder="1234567890"
              className={`${styles.inputBrd} top-[209px] left-[20px] `}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className={`${styles.labelText} top-[269px] w-[90px] `}>
              Email address<span className='text-red-700'>*</span>
            </label>
            <input
              type="email"
              placeholder="marry@example.com"
              className={`${styles.inputBrd} top-[278px] left-[20px] `}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className={`${styles.labelText} top-[338px] w-[68px] `}>
              Password<span className='text-red-700'>*</span>
            </label>
            <input
              type="password"
              placeholder="••••••••"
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
              placeholder="My Company"
              className={`${styles.inputBrd} top-[416px] left-[20px] `}
            />
          </div>

          {/* Are you an Agency? */}
          <div className='top-[474px] left-[20px] w-[132px] h-[47px] absolute'>
            <label className={`${styles.agencyText}`}>
              Are you an Agency?<span className='text-red-700'>*</span>
            </label>
            <div className="flex justify-between align-middle">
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
