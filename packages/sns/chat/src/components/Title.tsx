import React from 'react';
import { useAtomValue } from 'jotai';
import { rootAttributesAtom } from '../atoms/rootAttributes';

const Title = () => {
	const { pageChatTitle, pageChatLead } = useAtomValue(rootAttributesAtom);
	return (
		<div>
			<h2 className="text-[28px] leading-9 md:text-[32px] md:leading-10 font-bold mb-[12px]">
				{pageChatTitle}
			</h2>
			{pageChatLead && (
				<p className="text-[#425666] text-base leading-6 md:text-lg md:leading-7">
					{pageChatLead}
				</p>
			)}
		</div>
	);
};

export default React.memo(Title);
