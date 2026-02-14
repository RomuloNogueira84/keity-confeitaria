package com.keity.confeitaria.controller;

import com.keity.confeitaria.model.Pedido;
import com.keity.confeitaria.repository.PedidoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "*")
public class PedidoController {

    private final PedidoRepository repository;

    public PedidoController(PedidoRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public Pedido criarPedido(@RequestBody Pedido pedido) {
        return repository.save(pedido);
    }

    @GetMapping
    public List<Pedido> listarPedidos() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Pedido obterPedido(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    @DeleteMapping("/{id}")
    public void deletarPedido(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
