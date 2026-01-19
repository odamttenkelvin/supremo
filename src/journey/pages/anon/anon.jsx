// function Anonpage () {
//
//     const navigate = useNavigate()
//     const [loading, setLoading ] = useState(true)
//
//     const [{action}, {setAnonAction, setSuspended}] = useAppContext()
//
//     const [queryParams] = useSearchParams()
//
//     const uri = queryParams.get('returnUri') || ''
//     const act = queryParams.get('action') || ''
//     const app = queryParams.get('app') || ''
//     const payload = queryParams.get('payload') || ''
//     const suspendedId = queryParams.get('suspendedId') || ''
//
//     useEffect( () => {
//         async function processQueryParams () {
//
//             if (suspendedId) {
//                 const tree = queryParams.get('authIndexValue')
//                 setSuspended(uri, suspendedId, tree)
//                 return goTo('/anon/forgot-password')
//
//                 } else if (act != ''){
//                     if (payload) {
//                         setAnonAction(uri, act, app).then(() => navigateUser(act, payload))
//
//                         } else {
//                             setAnonAction(uri, act, app).then(() => navigateUser(act))
//                             }
//                     } else {
//                         navigateUser(action)
//                         }
//             }
//         processQueryParams()
//         }
//     }, [])
//
// const goTo = (page, payload) => {
//     setLoading(false)
//     if(page === '/error'){
//         console.log('BAA!')
//         const state = {operation:'', journeyStage:'', form}
//         }
//     }
//
