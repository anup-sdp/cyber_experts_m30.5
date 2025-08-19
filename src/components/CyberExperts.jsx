import { useEffect, useState } from "react";
import Cart from './Cart'
import MainBody from './MainBody'
import TopBar from './TopBar'

const CyberExperts = ()=>{
	const [experts, setExperts] = useState([]); // all experts
	const [cartList, setCartList] = useState([]); // selected experts

	const addExpert = (expert)=>{		
		const exists = cartList.find((e) => e.id === expert.id);
		if(exists){
			alert(`The cyber expert ${expert.name} already exists in Selected List`);
			return;
		} 		
		setCartList([...cartList, expert]);
	}

	const removeExpert = (expertId)=>{		
		setCartList(cartList.filter((item) => item.id !== expertId));
	}
	
	const totalPrice = cartList.reduce((total, expert)=> total + expert.salary, 0);

	useEffect(()=>{
		console.log('useEffect initialized');
		fetch(`experts.json`)
			.then(response => response.json())
			.then(data => setExperts(data));
		//console.log(experts);	 // async
	}, []); // runs at component mount

	// useEffect(()=>{
	// 	console.log('cartList :', cartList);		
	// }, [cartList]);

	return(
		<div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
			<TopBar	/>
			<div className="grid grid-cols-1 md:grid-cols-10 gap-2 mt-4">
				<div className="md:col-span-7 bg-gray-100 p-4 rounded-xl"><MainBody experts={experts} handleAdd={addExpert} /></div>
				
				<div className="md:col-span-3 rounded-xl">
					<div className="sticky top-4 z-10 max-h-[calc(100vh-4rem)] overflow-y-auto">
					    <Cart cartList={cartList} handleRemove={removeExpert} totalPrice={totalPrice}/>
					</div>
				</div>				
			</div>
		</div>
	);
}

export default CyberExperts;