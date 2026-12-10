import { FC } from 'react';
import { useAtomValue } from 'jotai';
import { rootAttributesAtom } from '@atoms/rootAttributes';
import { InfoItemList } from '../types/rootAttributes';

const linkClass = 'text-primary font-semibold no-underline hover:underline [overflow-wrap:anywhere]';

const Value: FC<{ item: InfoItemList }> = ({ item }) => {
	if (item.valueType === 'email') {
		return (
			<a className={linkClass} href={`mailto:${item.value}`}>
				{item.value}
			</a>
		);
	}
	if (item.valueType === 'phone') {
		return (
			<a className={linkClass} href={`tel:${item.value?.replace(/\s+/g, '')}`}>
				{item.value}
			</a>
		);
	}
	return <>{item.value}</>;
};

// Colonna contatti della pagina /chat, sul modello del mock "Parla con noi".
const Info: FC = () => {
	const { info } = useAtomValue(rootAttributesAtom);

	if (!info || !info?.items || !info?.items?.length) return null;

	return (
		<div className="flex flex-col text-base leading-6 text-[#1a1a1a]">
			{info.items.map((item, index) => {
				const isFirst = index === 0;
				const Heading = isFirst ? 'h2' : 'h3';
				return (
					<section key={item.id}>
						<Heading
							className={
								isFirst
									? 'flex items-center gap-2.5 text-primary font-bold text-2xl leading-8 mb-[16px]'
									: 'flex items-center gap-2.5 text-primary font-bold text-xl leading-7 mt-[28px] mb-[12px]'
							}
						>
							<i className={`bi bi-${item.bsIcon} text-2xl leading-none`} aria-hidden="true" />
							{item.title}
						</Heading>

						{item?.list && item.list.length > 0 && (
							<dl className="m-0">
								{item.list.map((listItem) => (
									<div key={listItem.id} className="mb-[12px]">
										<dt className="font-bold">{listItem.key}</dt>
										<dd className="mt-[2px] ms-0">
											<Value item={listItem} />
										</dd>
									</div>
								))}
							</dl>
						)}

						{item?.text && item.text.length > 0 && (
							<p className={isFirst ? 'md:text-lg md:leading-7' : 'mt-[24px] text-[#425666]'}>{item.text}</p>
						)}
					</section>
				);
			})}
		</div>
	);
};

export default Info;
