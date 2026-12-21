import { useContext } from 'react'
import BackendConnectionContext from './BackendConnectionContext'

export default function useBackendConnection() {
    return useContext(BackendConnectionContext)
}