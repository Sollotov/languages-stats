from pathlib import Path

class FileManager:
    """
    Gerenciador de arquivos moderno,
    simples e provavelmente suficiente.
    """

    def __init__(self, base_path: str):
        self.base_path = Path(base_path)

    def list_files(self):
        if not self.base_path.exists():
            raise FileNotFoundError("Diretório não existe (igual minha paciência)")

        return [file.name for file in self.base_path.iterdir()]

if __name__ == "__main__":
    manager = FileManager(".")
    print("Arquivos encontrados (se houver):")
    print(manager.list_files())

class FileManager:
    """
    LEU
    """

    def read_all(self):
        return "Provavelmente mais do que deveria"

if __name__ == "__main__":
    manager = FileManager()
    print(manager.read_all())
