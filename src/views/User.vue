<template>
    <section class="user-sec">
        <div class="user-sec__container">
            <div class="user-sec__header">
                <h1 class="user-sec__title">User Data</h1>
                <button class="user-sec__logout-btn" @click="handleLogout">
                    Logout
                </button>
            </div>

            <div class="user-sec__main-info" v-if="user">
                <div class="user-sec__main-info-header">
                    <div class="user-sec__header-text">
                        <h2 class="user-sec__name">{{ user.name }}</h2>
                        <p class="user-sec__username">{{ user.username }}</p>
                    </div>
                </div>

                <div class="user-sec__main-info-grid">
                    <div class="user-sec__info-block">
                        <div class="user-sec__info-title">Contacts</div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Email</span>
                            <span class="user-sec__info-value">{{ user.email }}</span>
                        </div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Phone</span>
                            <span class="user-sec__info-value">{{ user.phone }}</span>
                        </div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Website</span>
                            <span class="user-sec__info-value">{{ user.website }}</span>
                        </div>
                    </div>

                    <div class="user-sec__info-block">
                        <div class="user-sec__info-title">Address</div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Street</span>
                            <span class="user-sec__info-value">{{ user.address.street }}</span>
                        </div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Suite</span>
                            <span class="user-sec__info-value">{{ user.address.suite }}</span>
                        </div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">City</span>
                            <span class="user-sec__info-value">{{ user.address.city }}</span>
                        </div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Zip</span>
                            <span class="user-sec__info-value">{{ user.address.zipcode }}</span>
                        </div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Geo</span>
                            <span class="user-sec__info-value">
                                {{ user.address.geo.lat }}, {{ user.address.geo.lng }}
                            </span>
                        </div>
                    </div>

                    <div class="user-sec__info-block">
                        <div class="user-sec__info-title">Company</div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Name</span>
                            <span class="user-sec__info-value">{{ user.company.name }}</span>
                        </div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">Catch phrase</span>
                            <span class="user-sec__info-value">{{ user.company.catchPhrase }}</span>
                        </div>
                        <div class="user-sec__info-row">
                            <span class="user-sec__info-label">BS</span>
                            <span class="user-sec__info-value">{{ user.company.bs }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="todo-controls">
                <h2 class="todo-controls__title">Todo list</h2>

                <div class="todo-controls__row">
                    <div class="todo-controls__field">
                        <label>Status</label>
                        <select v-model="statusFilter">
                            <option value="all">All</option>
                            <option value="completed">Completed</option>
                            <option value="uncompleted">Uncompleted</option>
                            <option value="favorites">Favorites</option>
                        </select>
                    </div>

                    <div class="todo-controls__field">
                        <label>User</label>
                        <select v-model="userFilter">
                            <option value="all">All users</option>
                            <option
                                v-for="id in todoUserIds"
                                :key="id"
                                :value="id"
                            >
                                {{ id }}
                            </option>
                        </select>
                    </div>

                    <div class="todo-controls__field todo-controls__field--search">
                        <label>Search by title</label>
                        <input
                            type="text"
                            v-model="searchQuery"
                            placeholder="Enter title"
                        />
                    </div>

                    <button
                        class="todo-controls__clear-btn"
                        type="button"
                        @click="clearFilters"
                        :disabled="statusFilter === 'all' && userFilter === 'all' && !searchQuery.trim()"
                    >
                        Clear filters
                    </button>
                </div>
            </div>

            <div class="todo-create">
                <h3 class="todo-create__title">Create todo</h3>
                <div class="todo-create__row">
                    <div class="todo-create__field">
                        <label>User ID</label>
                        <input
                            type="number"
                            v-model.number="newTodoUserId"
                            min="1"
                        />
                    </div>
                    <div class="todo-create__field">
                        <label>Title</label>
                        <input
                            type="text"
                            v-model="newTodoTitle"
                            placeholder="Todo title"
                        />
                    </div>
                    <button
                        class="todo-create__btn"
                        @click="handleAddTodo"
                        :disabled="isAddingTodo || !newTodoUserId || !newTodoTitle.trim()"
                    >
                        {{ isAddingTodo ? 'Adding...' : 'Add' }}
                    </button>
                </div>
                <p v-if="addTodoError" class="todo-create__error">
                    {{ addTodoError }}
                </p>
            </div>

            <div class="todo-list">
                <h3 class="todo-list__title">Todos ({{ filteredTodos.length }})</h3>

                <p v-if="isLoadingTodos" class="todo-list__info">Loading todos...</p>
                <p v-else-if="!filteredTodos.length" class="todo-list__info">
                    No todos for current filters.
                </p>

                <ul v-else class="todo-list__grid">
                    <li
                        v-for="todo in filteredTodos"
                        :key="todo.id"
                        class="todo-card"
                    >
                        <div class="todo-card__header">
                            <span class="todo-card__id">#{{ todo.id }}</span>
                            <span class="todo-card__user">User: {{ todo.userId }}</span>
                        </div>
                        <p class="todo-card__title">{{ todo.title }}</p>
                        <div class="todo-card__footer">
                            <span
                                class="todo-card__status"
                                :class="{
                                    'todo-card__status--completed': todo.completed,
                                    'todo-card__status--uncompleted': !todo.completed
                                }"
                            >
                                {{ todo.completed ? 'Completed' : 'Uncompleted' }}
                            </span>
                            <button
                                class="todo-card__fav-btn"
                                @click="toggleFavorite(todo.id)"
                                :class="{ 'todo-card__fav-btn--active': isFavorite(todo.id) }"
                            >
                                {{ isFavorite(todo.id) ? '★ Favorite' : '☆ Add to favorite' }}
                            </button>
                        </div>
                    </li>
                </ul>
            </div>

        </div>
    </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useCounterStore } from '@/stores/counter'
import { useRouter } from 'vue-router'

const store = useCounterStore()
const router = useRouter()

const user = ref(null)

const todos = ref([])
const isLoadingTodos = ref(false)

const statusFilter = ref('all')
const userFilter = ref('all')
const searchQuery = ref('')

const favoriteIds = ref([])

const newTodoUserId = ref(null)
const newTodoTitle = ref('')
const isAddingTodo = ref(false)
const addTodoError = ref('')

const FAVORITES_KEY = 'favorite_todo_ids'

const loadFavoritesFromStorage = () => {
    try {
        const raw = localStorage.getItem(FAVORITES_KEY)
        favoriteIds.value = raw ? JSON.parse(raw) : []
    } catch (e) {
        favoriteIds.value = []
    }
}

const saveFavoritesToStorage = () => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds.value))
}

const isFavorite = (id) => {
    return favoriteIds.value.includes(id)
}

const toggleFavorite = (id) => {
    if (isFavorite(id)) {
        favoriteIds.value = favoriteIds.value.filter((favId) => favId !== id)
    } else {
        favoriteIds.value = [...favoriteIds.value, id]
    }
    saveFavoritesToStorage()
}

const getServerListData = async () => {
    isLoadingTodos.value = true
    try {
        const url = 'https://jsonplaceholder.typicode.com/todos'
        const data = await fetch(url)
        const response = await data.json()
        todos.value = response
    } catch (e) {
        console.error('Error loading todos', e)
    } finally {
        isLoadingTodos.value = false
    }
}

const todoUserIds = computed(() => {
    const ids = todos.value.map((t) => t.userId)
    return Array.from(new Set(ids)).sort((a, b) => a - b)
})

const filteredTodos = computed(() => {
    let result = [...todos.value]

    if (statusFilter.value === 'completed') {

        result = result.filter((t) => t.completed)

    } else if (statusFilter.value === 'uncompleted') {

        result = result.filter((t) => !t.completed)

    } else if (statusFilter.value === 'favorites') {

        result = result.filter((t) => isFavorite(t.id))
    }



    if (userFilter.value !== 'all') {
        result = result.filter((t) => t.userId === Number(userFilter.value))
    }

    if (searchQuery.value.trim()) {

        const q = searchQuery.value.trim().toLowerCase()

        result = result.filter((t) => t.title.toLowerCase().includes(q))

    }

    return result
})

const clearFilters = () => {
    statusFilter.value = 'all'
    userFilter.value = 'all'
    searchQuery.value = ''
}


const handleAddTodo = async () => {
    addTodoError.value = ''
    const userId = newTodoUserId.value
    const title = newTodoTitle.value.trim()

    if (!userId || !title) {
        addTodoError.value = 'Fill User ID and Title.'
        return
    }

    isAddingTodo.value = true
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId,
                title,
                completed: false
            })
        })

        if (!res.ok) {
            throw new Error('Failed to create todo')
        }

        const newTodo = await res.json()

        const currentIds = todos.value.map((t) => t.id || 0)
        const maxId = currentIds.length ? Math.max.apply(null, currentIds) : 0
        const localId = maxId + 1

        const todoWithLocalId = {
            ...newTodo,
            id: localId
        }

        todos.value = [todoWithLocalId, ...todos.value]
        newTodoUserId.value = null
        newTodoTitle.value = ''
        clearFilters()
    } catch (e) {
        console.error(e)
        addTodoError.value = 'Error while creating todo.'
    } finally {
        isAddingTodo.value = false
    }
}

const handleLogout = () => {
    store.isLoggedIn = false
    store.currentUser = null
    router.push({ name: 'home' }).catch(() => {})
}


onMounted(() => {
    user.value = store.currentUser
    loadFavoritesFromStorage()
    getServerListData()
})

</script>


<style lang="scss">
.user-sec{
    padding: 120px 0;
}

.user-sec__container{
    margin: 0 auto;
    max-width: 1200px;
    padding: 0 16px;
}

.user-sec__header{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.user-sec__title{
    font-size: 28px;
    font-weight: 600;
}

.user-sec__logout-btn{
    padding: 8px 16px;
    border-radius: 999px;
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    cursor: pointer;
    font-size: 14px;
    color: #ef4444;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: background 0.15s ease, border-color 0.15s ease, transform 0.05s ease;
}

.user-sec__logout-btn:hover{
    background: #fee2e2;
    border-color: #fecaca;
}

.user-sec__logout-btn:active{
    transform: translateY(1px);
}

.user-sec__main-info{
    margin-top: 24px;
    padding: 20px 24px;
    border-radius: 16px;
    background: #ffffff;
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.user-sec__main-info-header{
    display: flex;
    align-items: center;
    gap: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e5e7eb;
}

.user-sec__avatar{
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-weight: 600;
    font-size: 24px;
    flex-shrink: 0;
}

.user-sec__header-text{
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.user-sec__name{
    font-size: 20px;
    font-weight: 600;
    margin: 0;
}

.user-sec__username{
    font-size: 14px;
    color: #6b7280;
    margin: 0;
}

.user-sec__main-info-grid{
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
}

.user-sec__info-block{
    border-radius: 12px;
    background: #f9fafb;
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.user-sec__info-title{
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 4px;
    color: #111827;
}

.user-sec__info-row{
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-size: 13px;
}

.user-sec__info-label{
    color: #6b7280;
}

.user-sec__info-value{
    color: #111827;
    word-break: break-word;
}

.todo-controls{
    margin-top: 32px;
}

.todo-controls__title{
    font-size: 24px;
    margin-bottom: 16px;
}

.todo-controls__row{
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
}

.todo-controls__field{
    display: flex;
    flex-direction: column;
    min-width: 160px;
}

.todo-controls__field label{
    margin-bottom: 4px;
    font-size: 14px;
}

.todo-controls__field select,
.todo-controls__field input{
    padding: 8px 10px;
    border-radius: 4px;
    border: 1px solid #ccc;
    font-size: 14px;
}

.todo-controls__field--search{
    flex: 1;
    min-width: 220px;
}

.todo-controls__clear-btn{
    align-self: flex-end;
    padding: 8px 14px;
    border-radius: 999px;
    border: 1px solid #e5e7eb;
    background: #f3f4f6;
    cursor: pointer;
    font-size: 13px;
    white-space: nowrap;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.todo-controls__clear-btn:disabled{
    cursor: default;
    opacity: 0.6;
}

.todo-controls__clear-btn:not(:disabled):hover{
    background: #e5e7eb;
    border-color: #d1d5db;
}

.todo-create{
    margin-top: 32px;
    padding: 16px;
    border-radius: 8px;
    background: #f7f7f7;
}

.todo-create__title{
    margin-bottom: 12px;
    font-size: 20px;
}

.todo-create__row{
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: flex-end;
}

.todo-create__field{
    display: flex;
    flex-direction: column;
    min-width: 160px;
}

.todo-create__field label{
    margin-bottom: 4px;
    font-size: 14px;
}

.todo-create__field input{
    padding: 8px 10px;
    border-radius: 4px;
    border: 1px solid #ccc;
    font-size: 14px;
}

.todo-create__btn{
    padding: 10px 18px;
    border-radius: 4px;
    border: none;
    background: #3b82f6;
    color: #fff;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.2s ease;
}

.todo-create__btn:disabled{
    background: #9ca3af;
    cursor: default;
}

.todo-create__btn:not(:disabled):hover{
    background: #2563eb;
}

.todo-create__error{
    margin-top: 8px;
    color: #b91c1c;
    font-size: 13px;
}

.todo-list{
    margin-top: 32px;
}

.todo-list__title{
    font-size: 20px;
    margin-bottom: 12px;
}

.todo-list__info{
    font-size: 14px;
    color: #6b7280;
}

.todo-list__grid{
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: stretch;
    justify-content: flex-start;
}

.todo-card{
    border-radius: 8px;
    border: 1px solid #e5e7eb;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: #fff;
    flex: 0 0 260px;
}

.todo-card__header{
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #6b7280;
}

.todo-card__title{
    font-size: 14px;
}

.todo-card__footer{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: auto;
}

.todo-card__status{
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 11px;
}

.todo-card__status--completed{
    background: #dcfce7;
    color: #15803d;
}

.todo-card__status--uncompleted{
    background: #fee2e2;
    color: #b91c1c;
}

.todo-card__fav-btn{
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 12px;
    color: #4b5563;
}

.todo-card__fav-btn--active{
    color: #f59e0b;
}

@media (max-width: 768px){
    .user-sec{
        padding: 80px 0;
    }

    .user-sec__header{
        flex-direction: row;
    }

    .user-sec__main-info{
        padding: 16px 14px;
    }

    .todo-controls__row,
    .todo-create__row{
        flex-direction: column;
        align-items: stretch;
    }
}
</style>