package br.com.ironwolf;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/orcamentos")
public class OrcamentoController {
    private final OrcamentoRepository repo;
    private final String token;

    public OrcamentoController(OrcamentoRepository repo, @Value("${app.admin-token}") String token) {
        this.repo = repo;
        this.token = token;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void criar(@Valid @RequestBody Orcamento pedido) {
        repo.save(pedido);
    }

    // Só o dono da gráfica: exige o cabeçalho X-Admin-Token
    @GetMapping
    public List<Orcamento> listar(@RequestHeader(value = "X-Admin-Token", defaultValue = "") String enviado) {
        if (token.isBlank() || !token.equals(enviado)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        return repo.findAll();
    }
}
