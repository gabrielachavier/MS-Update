import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// --- Componente de Card de Doação (Baseado em pasted_file_OMercc_image.png) ---
const DoacaoCard = ({ title, status, description, user, date, email }) => (
  <Card className="w-full max-w-xs mx-auto">
    <CardContent className="p-4">
      {/* Placeholder para Imagem/Item */}
      <div className="w-full h-32 bg-gray-100 mb-4 rounded"></div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded ${status === 'Stock' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'}`}>
        {status}
      </span>
      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{description}</p>
      <Separator className="my-3" />
      <div className="text-xs text-gray-500 space-y-1">
        <p className="flex items-center"><i className="i-lucide-user mr-2"></i> {user}</p>
        <p className="flex items-center"><i className="i-lucide-calendar mr-2"></i> {date}</p>
        <p className="flex items-center"><i className="i-lucide-mail mr-2"></i> {email}</p>
      </div>
      <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600">
        <i className="i-lucide-message-square mr-2"></i> Fale com o Doador
      </Button>
    </CardContent>
  </Card>
);

// --- Componente de Formulário "Ofereça uma Doação" (Baseado em pasted_file_bfod9G_image.png) ---
const OferecaDoacaoForm = () => (
  <Card className="max-w-3xl mx-auto mt-12 p-6 shadow-lg">
    <CardHeader>
      <CardTitle className="text-2xl font-bold text-center">Ofereça uma Doação</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-full">
          <label className="text-sm font-medium">Título da Doação</label>
          <Input placeholder="Digne s unde" />
        </div>
        <div>
          <label className="text-sm font-medium">Descrição</label>
          <Textarea placeholder="Digne s descrição" />
        </div>
        <div>
          <label className="text-sm font-medium">Categoria</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Selecione a Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="roupa">Roupas</SelectItem>
              <SelectItem value="alimento">Alimentos</SelectItem>
              <SelectItem value="medicamento">Medicamentos</SelectItem>
              <SelectItem value="outros">Outros</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium">Quantidade</label>
          <Input placeholder="Digne s quantidade" />
        </div>
        <div>
          <label className="text-sm font-medium">Localização</label>
          <Input placeholder="Digne da doação" />
        </div>
        <div>
          <label className="text-sm font-medium">Seu Nome</label>
          <Input placeholder="Digne ecu nome" />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input placeholder="Digne ecu email" />
        </div>
        <div>
          <label className="text-sm font-medium">Telefone</label>
          <Input placeholder="Digne ecu telefone" />
        </div>
        <div>
          <label className="text-sm font-medium">Telefone (Alternativo)</label>
          <Input placeholder="Digue ecureternl" />
        </div>
      </div>
      <Button className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-lg">
        Ofereço Doação
      </Button>
    </CardContent>
  </Card>
);

// --- Página Principal de Doações ---
const DoacoesPage = () => {
  const mockDoacoes = [
    { id: 1, title: "Roupa de Cama", status: "Stock", description: "Adquirra de parce an invent noa doe oroser.", user: "Enivo Nagra", date: "1F/07/A25/14-2012", email: "invx@gma.com" },
    { id: 2, title: "Geladeira", status: "Addarecnpotso", description: "Acodaira parte invennrepne padoaar.", user: "Courca", date: "1F/07/A13/14-2013", email: "invx@gona.com" },
    { id: 3, title: "Livros infantis", status: "Bfuit", description: "Acojera leme pata invainae muerpia-dere", user: "Premqui", date: "1F/74/13/14-2013", email: "invx@aogema.com" },
    { id: 4, title: "Cadeira de Rediss", status: "Addaforatso", description: "Centraiçniipntte mieto-oa, ante paoxo", user: "Ino Loxarata", date: "1F/07/A13/14-2012", email: "invx@aogema.com" },
  ];

  return (
    <DashboardLayout>
      <div className="container mx-auto py-12 px-4">
        {/* Seção de Doações Disponíveis */}
        <h1 className="text-4xl font-bold text-center mb-4">DOAÇÕES DISPONÍVEIS</h1>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
          Veja us hana raãelorman icepra arta jei ná doe davo entira om conéno co qe conóri de
        </p>
        <div className="text-center mb-12">
          <Button className="bg-orange-500 hover:bg-orange-600 text-lg py-6 px-10">
            <i className="i-lucide-hand-heart mr-2"></i> Doar Agora
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockDoacoes.map(doacao => (
            <DoacaoCard key={doacao.id} {...doacao} />
          ))}
        </div>

        {/* Seção de Oferecer Doação */}
        <OferecaDoacaoForm />

      </div>
    </DashboardLayout>
  );
};

export default DoacoesPage;
