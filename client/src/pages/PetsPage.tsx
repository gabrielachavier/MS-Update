import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// --- Componente de Card de Pet Desaparecido (Baseado em pasted_file_QpZDO4_image.png) ---
const PetCard = ({ name, status, details, location, phone, email }) => (
  <Card className="w-full max-w-xs mx-auto">
    <CardContent className="p-4">
      {/* Placeholder para Imagem/Pet */}
      <div className="w-full h-32 bg-gray-100 mb-4 rounded flex items-center justify-center">
        {/* Usando um ícone placeholder para o pet */}
        <i className="i-lucide-paw-print text-6xl text-gray-400"></i>
      </div>
      <h3 className="text-xl font-bold mb-1">{name}</h3>
      <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded ${status === 'Perdido' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
        {status}
      </span>
      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{details}</p>
      <Separator className="my-3" />
      <div className="text-xs text-gray-500 space-y-1">
        <p className="flex items-center"><i className="i-lucide-map-pin mr-2"></i> {location}</p>
        <p className="flex items-center"><i className="i-lucide-phone mr-2"></i> {phone}</p>
        <p className="flex items-center"><i className="i-lucide-mail mr-2"></i> {email}</p>
      </div>
      <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600">
        <i className="i-lucide-message-square mr-2"></i> Entrar em Contato
      </Button>
    </CardContent>
  </Card>
);

// --- Componente de Formulário "Reportar Pet Desaparecido" (Baseado em pasted_file_jkNDgt_image.png) ---
const ReportarPetForm = () => (
  <Card className="max-w-4xl mx-auto mt-12 p-6 shadow-lg">
    <CardHeader>
      <CardTitle className="text-2xl font-bold text-center">Reportar Pet Desaparecido</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="text-sm font-medium">Nome do Pet</label>
          <Input />
        </div>
        <div>
          <label className="text-sm font-medium">Tipo</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cachorro">Cachorro</SelectItem>
              <SelectItem value="gato">Gato</SelectItem>
              <SelectItem value="passaro">Pássaro</SelectItem>
              <SelectItem value="outros">Outros</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium">Raça</label>
          <Input />
        </div>
        <div>
          <label className="text-sm font-medium">Cor</label>
          <Input />
        </div>
        <div>
          <label className="text-sm font-medium">Último Local Visto</label>
          <Input />
        </div>
        <div>
          <label className="text-sm font-medium">Data do Desaparecimento</label>
          <Input type="date" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium">Descrição</label>
          <Textarea />
        </div>
        <div>
          <label className="text-sm font-medium">Telefone</label>
          <Input />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium">Recompensa (opcional)</label>
          <Input />
        </div>
      </div>
      <Button className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-lg">
        Reportar Pet Desaparecido
      </Button>
    </CardContent>
  </Card>
);

// --- Página Principal de Pets ---
const PetsPage = () => {
  const mockPets = [
    { id: 1, name: "Max", status: "Perdido", details: "Comjar - 1nlmem", location: "8.H.D. aun", phone: "3.aea", email: "b'nten@email" },
    { id: 2, name: "Bella", status: "Perdido", details: "Tuluau - 1.1/000", location: "94.00", phone: "42.aea", email: "981.920 'ama" },
    { id: 3, name: "Luna", status: "Perdido", details: "Sonnlerr - 1.7.00", location: "4nng", phone: "12 1.8ca", email: "Sollc@0720" },
    { id: 4, name: "Thor", status: "Perdido", details: "Nonloni - 1rnmam", location: "19.2.3.00", phone: "1anra", email: "urcn@eomail.con" },
  ];

  return (
    <DashboardLayout>
      <div className="container mx-auto py-12 px-4">
        {/* Seção de Pets Desaparecidos */}
        <h1 className="text-4xl font-bold text-center mb-4">PETS DESAPARECIDOS</h1>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
          Appa ta 'auntor as'alanat adnoular indio'istigu sorac talaeas corn marga-pou tnine alium moraque, cirtin de nossing an'rrae Appaa interrugas
        </p>
        <div className="text-center mb-12">
          <Button className="bg-orange-500 hover:bg-orange-600 text-lg py-6 px-10">
            <i className="i-lucide-search mr-2"></i> Encontrar Pet
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockPets.map(pet => (
            <PetCard key={pet.id} {...pet} />
          ))}
        </div>

        {/* Seção de Reportar Pet Desaparecido */}
        <ReportarPetForm />

      </div>
    </DashboardLayout>
  );
};

export default PetsPage;
