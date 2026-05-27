/*
* File: researcherService.js
* Author: Lengyel István
* Copyright: 2026, Lengyel István
* Group: Szoft V
* Date: 2026-05-23
* Github: https://github.com/Bletox/Vulkan_dolgozat.git
* Licenc: MIT
*/

const url = 'http://localhost:8000/api/researchers'

async function getResearchers() {
    console.log('Start...')
    const response = await fetch(url)
    const result = await response.json()
    return result.data
}

export { getResearchers }