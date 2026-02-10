<template>
    <section class="home-sec">
        <div class="home-sec__contaienr">
            <div class="home-sec__modal auth-modal">
                <div class="auth-modal__header">
                    <p class="auth-modal__title">description</p>
                </div>

                <div class="auth-modal__body">
                    <p class="auth-modal__description">description</p>


                    <div class="auth-modal__inp-wrapper">
                        <input 
                            type="text"
                            class="auth-modal__inp"
                            :class="{ error: userNameError }"
                            placeholder="Username"
                            v-model="userName"
                            @input="validateUserName"
                        />

                        <p v-if="userNameError" class="error-text">
                            {{ userNameError }}
                        </p>
                    </div>

                    <div class="auth-modal__inp-wrapper">
                        <input 
                            type="text"
                            class="auth-modal__inp"
                            :class="{ error: userPhoneError }"
                            placeholder="Phone Number"
                            v-model="userPhone"
                            @input="validateUserPhone"
                        />

                        <p v-if="userPhoneError" class="error-text">
                            {{ userPhoneError }}
                        </p>
                    </div>

                    <div class="auth-modal__btn-wrapper">
                        <button class="auth-modal__btn-reg" @click="validationForm">
                            Register
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'

import { useCounterStore } from '@/stores/counter'

import { useRouter } from 'vue-router'

const store = useCounterStore()

const router = useRouter()

const userName = ref('')

const userPhone = ref('')

const userNameError = ref('')

const userPhoneError = ref('')

const queryUrl = 'https://jsonplaceholder.typicode.com/users'

const users = ref(null)



const validateUserName = () => {

  userName.value = userName.value.replace(/[^a-zA-Zа-яА-Я]/g, '')

  if (!userName.value) {
    userNameError.value = 'Enter username'
    return
  }

  if (userName.value.length < 3) {
    userNameError.value = 'Minimum 3 characters'
    return
  }

  userNameError.value = ''
}


const validateUserPhone = () => {

  userPhone.value = userPhone.value.replace(/[a-zA-Zа-яА-Я]/g, '')

  if (!userPhone.value) {
    userPhoneError.value = 'Enter phone number'
    return
  }

  if (userPhone.value.length < 6) {
    userPhoneError.value = 'Phone number is too short'
    return
  }

  userPhoneError.value = ''
}


const validationForm = () => {

  validateUserName()
  validateUserPhone()

  if (userNameError.value || userPhoneError.value) return

  getServerUserList()
}

const clearPhoneValue = (phone) => {
  if (!phone) return ''

  let cleared = String(phone).toLowerCase()
  cleared = cleared.split(/\s*(x|ext|extension)\s*/)[0]

  cleared = cleared.replace(/\D/g, '')

  return cleared
}

const checkUserExist = ()=>{
    const userList = users.value

    for(let i = 0; i < userList.length; i++){
        if(+clearPhoneValue(userList[i].phone) == +clearPhoneValue(userPhone.value) && userList[i].username == userName.value){
            accessExistUser(userList[i])
            return
        }
    }

    alert('Validation error, user with these credentials was not found')
}



const accessExistUser = (data)=>{
    store.isLoggedIn = true
    store.currentUser = data
    router.push({ name: 'user' })
}



const getServerUserList = async ()=>{
    try{
        let dataUsers = await fetch(queryUrl)
        let jsonDataUser = await dataUsers.json()
        console.log(jsonDataUser)

        if(jsonDataUser?.length > 0){
            users.value = jsonDataUser
            checkUserExist()
        }
        else{
            alert('Error. User list is empty')
        }

        
    }
    catch(error){
        console.log(error)
        alert('Error while fetching data from server')
    }
    
}
</script>



<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

* {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
}
input{
    outline: 0 none !important;
}
body{
    font-family: "Roboto", sans-serif;
}

.home-sec{
    display: flex;
    justify-content: center;
    align-items: center;
    background:#545454;
    height: 100vh;
}

.auth-modal{
    width: 450px;
    border-radius: 5px;
    overflow: hidden;
}
.auth-modal__header{
    padding: 15px;
    background: #A5A5A5;
}
.auth-modal__title{
    font-size: 17px;
    text-align: center;
    line-height: 21px;
    color: #5F5F5F;
}
.auth-modal__body{
    padding: 15px 25px 30px 25px;
    background: #C3C3C3;
}

.auth-modal__description{
    margin-bottom: 14px;
    font-size: 15px;
    color: #5F5F5F;
    line-height: 21px;
}
.auth-modal__inp-wrapper{
    margin-bottom: 20px;
}

.auth-modal__inp{
    width: 100%;
    border-radius: 5px;
    padding: 10px;
    color: #353535;
    border: solid 1px #fff;
    font-size: 17px;
    background: #fff;

    &::placeholder{
        color: #353535; 
    }
}
.auth-modal__btn-wrapper{
    padding-top: 5px;
}
.auth-modal__btn-reg{
    width: 100%;
    border: none;
    font-size: 17px;
    border-radius: 5px;
    padding: 10px;
    text-align: center;
    font-weight: 600;
    color: #fff;
    line-height: 21px;
    cursor: pointer;
    background: #519945;
}

.error {
  border: 1px solid red;
}

.error-text {
  color: red;
  font-size: 12px;
  margin-top: 4px;
}
</style>