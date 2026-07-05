import { getDictionary } from "@/lib/dictionaries";
import ClientButton from "./clientButton";
import { SC_CenterMenu } from "./styles";

const Index = async ({locale}: {locale: string}) => {
    const dict = await getDictionary(locale);
    return (
        <SC_CenterMenu>
            {dict.centerMenu.itens.map((item, i) => (
                <ClientButton key={item} item={item} i={i} routes={dict.routes}/>
            ))}
        </SC_CenterMenu>
  )
}

export default Index