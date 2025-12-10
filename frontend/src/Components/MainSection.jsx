
import { useSelector } from 'react-redux'
import Card from '../Components/Card'

export default function MainSection({ }) {

    const {todos, loading} = useSelector((state) => state.todo);
    return (
        <div className='flex flex-col '>
            {/* <input type="text" placeholder='input title' /> */}
            <div className='flex flex-col justify-center items-center gap-6'>
                {
                    todos.map((item, index) => {
                        return <Card key={index} title={item.title} id={item._id} />
                    })
                }

            </div>

        </div>
    )
}
